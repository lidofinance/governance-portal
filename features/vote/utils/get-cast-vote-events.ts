import { aragonVotingAbi } from 'abi/generated';
import { VoteEvent, VoterState } from 'shared/votes/types';
import type { Address, GetLogsReturnType, PublicClient } from 'viem';
import { findAbiItem } from 'utils/find-abi-item';
import { fetchLogsInParallelChunks } from 'utils/fetch-logs-in-parallel';

const castVoteEventAbi = findAbiItem({
  abi: aragonVotingAbi,
  name: 'CastVote',
  type: 'event',
});

const attemptCastVoteAsDelegateAbi = findAbiItem({
  abi: aragonVotingAbi,
  name: 'AttemptCastVoteAsDelegate',
  type: 'event',
});

type CastVoteLog = GetLogsReturnType<
  typeof castVoteEventAbi,
  [typeof castVoteEventAbi],
  true
>[number];

type AttemptCastVoteAsDelegateLog = GetLogsReturnType<
  typeof attemptCastVoteAsDelegateAbi,
  [typeof attemptCastVoteAsDelegateAbi],
  true
>[number];

type VoteInfo = Pick<
  CastVoteLog,
  'blockNumber' | 'transactionIndex' | 'logIndex'
> &
  CastVoteLog['args'];

type VotesMap = Record<string, VoteInfo>;

type Args = {
  votingContractAddress: Address;
  client: PublicClient;
  voteId: bigint;
  fromBlock: bigint;
  toBlock: bigint;
  stateBlock?: bigint;
};

export const getCastVoteEvents = async ({
  votingContractAddress,
  client,
  voteId,
  fromBlock,
  toBlock,
  stateBlock,
}: Args): Promise<VoteEvent[]> => {
  const [castVoteEvents, castVoteAsDelegateEvents] = await Promise.all([
    fetchLogsInParallelChunks<CastVoteLog>({
      client,
      address: votingContractAddress,
      event: castVoteEventAbi,
      args: { voteId },
      fromBlock,
      toBlock,
    }),
    fetchLogsInParallelChunks<AttemptCastVoteAsDelegateLog>({
      client,
      address: votingContractAddress,
      event: attemptCastVoteAsDelegateAbi,
      args: { voteId },
      fromBlock,
      toBlock,
    }),
  ]);

  if (castVoteEvents.length === 0) {
    return [];
  }

  const votesMap: VotesMap = {};

  // Logs come in chain order, so the latest vote of each voter wins
  for (const event of castVoteEvents) {
    votesMap[event.args.voter.toLowerCase()] = {
      blockNumber: event.blockNumber,
      transactionIndex: event.transactionIndex,
      logIndex: event.logIndex,
      ...event.args,
    };
  }

  // AttemptCastVoteAsDelegate also lists voters the contract skipped,
  // only the voter state tells whose vote was really cast by a delegate
  const voters = Object.keys(votesMap) as Address[];
  const voterStates = await client.readContract({
    address: votingContractAddress,
    abi: aragonVotingAbi,
    functionName: 'getVoterStateMultipleAtVote',
    args: [voteId, voters],
    blockNumber: stateBlock,
  });
  const delegatedVoters = new Set<string>(
    voters.filter(
      (_, i) =>
        voterStates[i] === VoterState.DelegateYea ||
        voterStates[i] === VoterState.DelegateNay,
    ),
  );

  // ${delegateAddress}-${supports} -> VoteEvent
  const delegatedVotesMap: Record<string, VoteEvent | undefined> = {};

  for (const delegateEvent of castVoteAsDelegateEvents) {
    const nestedVotes: VoteEvent[] = [];

    for (const voter of delegateEvent.args.voters) {
      const key = voter.toLowerCase();
      const voteEvent = votesMap[key];

      if (!voteEvent) {
        continue;
      }

      if (
        delegatedVoters.has(key) &&
        voteEvent.blockNumber === delegateEvent.blockNumber &&
        voteEvent.transactionIndex === delegateEvent.transactionIndex &&
        voteEvent.logIndex < delegateEvent.logIndex
      ) {
        nestedVotes.push({
          stake: voteEvent.stake,
          voter: voteEvent.voter,
          supports: voteEvent.supports,
        });

        delete votesMap[key];
      }
    }

    if (nestedVotes.length > 0) {
      const delegateSupports = nestedVotes[0].supports;
      const delegateKey = `${delegateEvent.args.delegate.toLowerCase()}-${delegateSupports}`;
      const existingDelegatedVote = delegatedVotesMap[delegateKey];

      let delegatedVotes = nestedVotes;
      // If there is an existing delegated vote with the same `supports` value,
      // we need to merge two delegated votes.
      if (existingDelegatedVote) {
        const nestedVotesMap = new Map<string, VoteEvent>();

        [
          ...(existingDelegatedVote.delegatedVotes ?? []),
          ...nestedVotes,
        ].forEach((v) => {
          nestedVotesMap.set(v.voter.toLowerCase(), v);
        });

        delegatedVotes = Array.from(nestedVotesMap.values());
      }

      const delegatedStake = delegatedVotes.reduce(
        (acc, v) => acc + v.stake,
        BigInt(0),
      );

      const sortedVotes = delegatedVotes.sort((a, b) => {
        return a.stake > b.stake ? -1 : 1;
      });

      delegatedVotesMap[delegateKey] = {
        voter: delegateEvent.args.delegate,
        delegatedVotes: sortedVotes,
        supports: delegateSupports,
        stake: delegatedStake,
      };
    }
  }

  return [
    ...(Object.values(votesMap) as VoteEvent[]),
    ...(Object.values(delegatedVotesMap) as VoteEvent[]),
  ].sort((a, b) => {
    return a.stake > b.stake ? -1 : 1;
  });
};
