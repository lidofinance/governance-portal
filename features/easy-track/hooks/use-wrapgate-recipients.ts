import { useQuery } from '@tanstack/react-query';
import {
  Address,
  ContractFunctionExecutionError,
  isAddressEqual,
  zeroAddress,
} from 'viem';
import { useLidoSDK } from 'providers/lido-sdk';
import { RewardsShareWrapgateFactory } from 'shared/blockchain/contract-addresses';
import { wrapgateAbi } from 'abi/generated/Wrapgate';
import { wrapgateFactoryAbi } from 'abi/generated/WrapgateFactory';

export const useWrapgateRecipients = (
  addresses: readonly Address[],
  enabled: boolean,
) => {
  const { chainId, rpcProvider } = useLidoSDK();

  const factoryAddressRaw = RewardsShareWrapgateFactory[chainId];
  const factoryAddress =
    typeof factoryAddressRaw === 'string' ? factoryAddressRaw : undefined;

  return useQuery({
    queryKey: ['wrapgate-recipients', chainId, factoryAddress, addresses],
    enabled: enabled && !!factoryAddress && addresses.length > 0,
    queryFn: async () => {
      const wrapgateRecipients: Record<Address, Address> = {};

      if (!factoryAddress) {
        return wrapgateRecipients;
      }

      const recipientResults = await rpcProvider.multicall({
        contracts: addresses.map(
          (address) =>
            ({
              address,
              abi: wrapgateAbi,
              functionName: 'RECIPIENT',
            }) as const,
        ),
      });

      const candidates: { address: Address; recipient: Address }[] = [];
      recipientResults.forEach((result, i) => {
        if (result.status === 'success') {
          if (!isAddressEqual(result.result, zeroAddress)) {
            candidates.push({
              address: addresses[i],
              recipient: result.result,
            });
          }
          return;
        }
        // viem folds a failed RPC request into per-call failures named after
        // the aggregate call, so only a RECIPIENT() failure means "not a Wrapgate"
        if (
          !(
            result.error instanceof ContractFunctionExecutionError &&
            result.error.functionName === 'RECIPIENT'
          )
        ) {
          throw result.error;
        }
      });

      if (candidates.length === 0) {
        return wrapgateRecipients;
      }

      const computedAddresses = await rpcProvider.multicall({
        allowFailure: false,
        contracts: candidates.map(
          ({ recipient }) =>
            ({
              address: factoryAddress,
              abi: wrapgateFactoryAbi,
              functionName: 'computeAddress',
              args: [recipient],
            }) as const,
        ),
      });

      candidates.forEach(({ address, recipient }, i) => {
        if (isAddressEqual(computedAddresses[i], address)) {
          wrapgateRecipients[address] = recipient;
        }
      });

      return wrapgateRecipients;
    },
  });
};
