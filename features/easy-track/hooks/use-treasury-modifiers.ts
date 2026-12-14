import { useQuery } from '@tanstack/react-query';
import { Address } from 'viem';
import { useLidoSDK } from 'providers/lido-sdk';
import { useReadContract } from 'shared/blockchain/hooks/use-read-contract';
import { executeTreasuryRoleTransactionsAbi } from 'abi/generated';
import { ContractObject } from 'shared/blockchain/types';

export type ModifierKey = 'operator' | 'safety' | 'orders' | 'firstLoss';

export const useTreasuryModifiers = (
  factory: ContractObject<typeof executeTreasuryRoleTransactionsAbi>,
) => {
  const { chainId } = useLidoSDK();
  const factoryContract = useReadContract(factory);

  return useQuery({
    queryKey: [
      'execute-treasury-role-transactions-modifiers',
      chainId,
      factoryContract.address,
    ],
    enabled: !!factoryContract.address,
    staleTime: Infinity,
    queryFn: async () => {
      const [operator, safety, orders, firstLoss] = await Promise.all([
        factoryContract.readContract('operatorModifier'),
        factoryContract.readContract('safetyModifier'),
        factoryContract.readContract('ordersModifier'),
        factoryContract.readContract('firstLossModifier'),
      ]);

      if (!operator || !safety || !orders || !firstLoss) {
        throw new Error('Failed to read treasury roles modifiers');
      }

      return [
        { key: 'operator', title: 'Operator', address: operator },
        { key: 'safety', title: 'Safety', address: safety },
        { key: 'orders', title: 'Orders', address: orders },
        { key: 'firstLoss', title: 'First-loss', address: firstLoss },
      ] satisfies { key: ModifierKey; title: string; address: Address }[];
    },
  });
};
