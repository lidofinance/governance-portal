import { CHAINS } from '@lidofinance/lido-ethereum-sdk';
import { Address } from 'viem';

export const COMMITTEES: Partial<
  Record<CHAINS, Partial<Record<Address, string>>>
> = {
  [CHAINS.Mainnet]: {
    '0x8772E3a2D86B9347A2688f9bc1808A6d8917760C': 'CircuitBreakerCommittee',
    '0x2570e0b22AD904501dfB0d49575991ACB801dD91': 'CuratedModuleCommittee',
    '0x18A1065c81b0Cc356F1b1C843ddd5E14e4AefffF': 'StVaultsCommittee',
  },
};
