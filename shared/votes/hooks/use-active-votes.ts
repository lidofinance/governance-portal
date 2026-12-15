import { useQuery } from '@tanstack/react-query';
import { useReadContract } from 'shared/blockchain/hooks/use-read-contract';
import { AragonVoting } from 'shared/blockchain/contracts';
import { useConfig } from 'config';
import { useLidoSDK } from 'providers/lido-sdk';
import { fetchAragonVotes } from '../utils/fetch-aragon-votes';
import { useFlaggedVoteIds, useVoteLabels } from './use-vote-labels';

type Props = {
  limit: number;
  shouldGetActive?: boolean;
};

export const useActiveVotes = ({ limit, shouldGetActive = true }: Props) => {
  const votingContract = useReadContract(AragonVoting);
  const { chainId, rpcProvider } = useLidoSDK();
  const { useLocalCache } = useConfig().userConfig.savedUserConfig;
  const flaggedVoteIds = useFlaggedVoteIds();
  const { isLoading: isLabelsLoading, isError: isLabelsError } =
    useVoteLabels();

  const query = useQuery({
    queryKey: ['active-votes', limit, chainId, useLocalCache, flaggedVoteIds],
    enabled: !!flaggedVoteIds,
    queryFn: async () => {
      try {
        const [voteTime, objectionPhaseTime] = await Promise.all([
          votingContract.readContract('voteTime'),
          votingContract.readContract('objectionPhaseTime'),
        ]);
        if (voteTime === null || objectionPhaseTime === null) {
          throw new Error('Failed to read vote timings');
        }

        const votes = await fetchAragonVotes({
          votingContract,
          chainId,
          limit,
          excludedVoteIds: flaggedVoteIds,
          client: rpcProvider,
          onlyActive: shouldGetActive,
          voteTime: Number(voteTime),
          useLocalCache,
        });

        if (votes.length === 0) {
          return { votes: [] };
        }

        const parsedVotes = votes.map((vote) => {
          return {
            voteId: vote.id,
            proposalId: vote.id,
            vote,
            canExecute: vote.canExecute,
            event: vote.startEvent,
            state: vote.state,
            voteTime: Number(voteTime),
            objectionPhaseTime: Number(objectionPhaseTime),
          };
        });

        return {
          votes: parsedVotes,
        };
      } catch (e) {
        console.error('Error in useActiveVotes:', e);
        throw e;
      }
    },
  });

  return {
    data: query.data,
    isFetching: query.isFetching || isLabelsLoading,
    isLoading: query.isLoading || isLabelsLoading,
    isError: (query.isError || isLabelsError) && !query.data,
  };
};
