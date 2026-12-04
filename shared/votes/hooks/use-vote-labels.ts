import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLidoSDK } from 'providers/lido-sdk';
import { AragonVoting, VoteLabels } from 'shared/blockchain/contracts';
import { useReadContract } from 'shared/blockchain/hooks/use-read-contract';

export const VoteLabel = {
  None: 0,
  Verified: 1,
  Flagged: 2,
} as const;

export type VoteLabel = (typeof VoteLabel)[keyof typeof VoteLabel];

const LABELS_CHUNK_SIZE = 1000;

export const useVoteLabels = () => {
  const { chainId } = useLidoSDK();
  const voting = useReadContract(AragonVoting);
  const voteLabels = useReadContract(VoteLabels);

  return useQuery({
    queryKey: ['vote-labels', chainId, voting.address],
    queryFn: async (): Promise<VoteLabel[]> => {
      const rawVotesLength = await voting.readContract('votesLength');
      if (rawVotesLength === null) {
        throw new Error('Failed to read votesLength');
      }
      const votesLength = Number(rawVotesLength);
      const voteIds = Array.from({ length: votesLength }, (_, id) =>
        BigInt(id),
      );

      const labels: VoteLabel[] = [];
      for (let start = 0; start < votesLength; start += LABELS_CHUNK_SIZE) {
        const chunkIds = voteIds.slice(start, start + LABELS_CHUNK_SIZE);
        const chunk = await voteLabels.readContract('getVoteLabels', [
          chunkIds,
        ]);
        if (chunk === null) {
          throw new Error('Failed to read vote labels');
        }
        labels.push(...(chunk as VoteLabel[]));
      }
      return labels;
    },
    staleTime: 90 * 1000,
    refetchOnMount: true,
  });
};

export const useVoteLabel = (voteId: number) => {
  const { data: labels, isLoading } = useVoteLabels();
  if (labels) return labels[voteId] ?? VoteLabel.None;
  return isLoading ? undefined : VoteLabel.None;
};

export const useFlaggedVoteIds = () => {
  const { data: labels } = useVoteLabels();

  return useMemo(
    () =>
      labels?.flatMap((label, voteId) =>
        label === VoteLabel.Flagged ? [voteId] : [],
      ),
    [labels],
  );
};
