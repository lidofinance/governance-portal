import { useLidoSDK } from 'providers/lido-sdk';
import { useQuery } from '@tanstack/react-query';
import { AragonVoting } from 'shared/blockchain/contracts';
import { getCastVoteEvents } from '../utils/get-cast-vote-events';
import { useContractAddress } from 'shared/blockchain/hooks/use-contract-address';
import { Vote, VoteEvent } from 'shared/votes/types';
import { estimateExecuteVoteBlockRange } from 'shared/votes/utils/estimate-execute-vote-block-range';

export const useCastVoteEvents = (
  vote: Vote | undefined,
  voteTime: number | undefined,
  cachedVoteEvents: VoteEvent[] | null | undefined,
) => {
  const { chainId, rpcProvider } = useLidoSDK();
  const votingContractAddress = useContractAddress(AragonVoting);

  return useQuery({
    queryKey: ['vote-cast-events', vote?.id, chainId],
    staleTime: Infinity,
    enabled: !!vote && !!voteTime && !cachedVoteEvents,
    initialData: cachedVoteEvents ?? undefined,
    queryFn: async () => {
      if (!vote || !voteTime) {
        return [];
      }

      const latestBlock = await rpcProvider.getBlock({ blockTag: 'latest' });
      const { voteEndBlock } = estimateExecuteVoteBlockRange({
        snapshotBlockNumber: vote.snapshotBlock,
        startDate: vote.startDate,
        voteTimeSecs: voteTime,
        latestBlock,
      });
      const isEnded = voteEndBlock < latestBlock.number;

      return getCastVoteEvents({
        votingContractAddress,
        client: rpcProvider,
        voteId: BigInt(vote.id),
        fromBlock: vote.snapshotBlock,
        toBlock: isEnded ? voteEndBlock : latestBlock.number,
        // Without the block, an RPC node behind the logs returns old voter states.
        // An ended vote has final states, and its end block needs an archive node.
        stateBlock: isEnded ? undefined : latestBlock.number,
      });
    },
  });
};
