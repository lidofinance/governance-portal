import { Address } from 'viem';
import { normalize } from 'viem/ens';
import { useLidoSDK } from '../../providers/lido-sdk';
import { useQuery } from '@tanstack/react-query';

const MAX_ENS_NAME_LENGTH = 40;

export const useEnsNames = (addresses: Address[], voteId: number) => {
  const { chainId, rpcProvider } = useLidoSDK();

  return useQuery({
    queryKey: ['ens-names', chainId, voteId, addresses],
    enabled: addresses.length > 0,
    staleTime: Infinity,
    queryFn: async () => {
      const result: Record<string, string | null> = {};

      await Promise.all(
        addresses.map(async (address) => {
          try {
            const ensName = await rpcProvider.getEnsName({ address });
            // `normalize` throws on spaces and other characters ENS forbids
            result[address] =
              ensName &&
              ensName.length <= MAX_ENS_NAME_LENGTH &&
              normalize(ensName) === ensName
                ? ensName
                : null;
          } catch {
            result[address] = null;
          }
        }),
      );

      return result;
    },
  });
};
