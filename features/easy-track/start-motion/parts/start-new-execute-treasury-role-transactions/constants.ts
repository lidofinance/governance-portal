import { CHAINS } from '@lidofinance/lido-ethereum-sdk';
import {
  Address,
  encodeFunctionData,
  erc20Abi,
  Hex,
  maxUint256,
  parseEther,
  stringToHex,
} from 'viem';
import { ModifierKey } from '@easy-track/hooks/use-treasury-modifiers';

// MAX_WRITES in ExecuteTreasuryRoleTransactions.sol
export const MAX_WRITES = 64;

export type Preset = {
  label: string;
  writes: {
    modifier: ModifierKey;
    role: Hex;
    to: Address;
    data: Hex;
  }[];
};

const MOCK_TOKEN: Address = '0x1111111111111111111111111111111111111111';
const MOCK_SPENDER: Address = '0x2222222222222222222222222222222222222222';
const MOCK_RECIPIENT: Address = '0x3333333333333333333333333333333333333333';

// Mock presets until the real ones are defined
export const PRESETS: Partial<Record<CHAINS, Preset[]>> = {
  [CHAINS.Hoodi]: [
    {
      label: 'Approve spender',
      writes: [
        {
          modifier: 'orders',
          role: stringToHex('ORDERS', { size: 32 }),
          to: MOCK_TOKEN,
          data: encodeFunctionData({
            abi: erc20Abi,
            functionName: 'approve',
            args: [MOCK_SPENDER, maxUint256],
          }),
        },
      ],
    },
    {
      label: 'Revoke approval',
      writes: [
        {
          modifier: 'safety',
          role: stringToHex('SAFETY', { size: 32 }),
          to: MOCK_TOKEN,
          data: encodeFunctionData({
            abi: erc20Abi,
            functionName: 'approve',
            args: [MOCK_SPENDER, 0n],
          }),
        },
      ],
    },
    {
      label: 'Transfer to recipient',
      writes: [
        {
          modifier: 'operator',
          role: stringToHex('OPERATOR', { size: 32 }),
          to: MOCK_TOKEN,
          data: encodeFunctionData({
            abi: erc20Abi,
            functionName: 'transfer',
            args: [MOCK_RECIPIENT, parseEther('100')],
          }),
        },
      ],
    },
    {
      label: 'Approve and transfer',
      writes: [
        {
          modifier: 'firstLoss',
          role: stringToHex('FIRST_LOSS', { size: 32 }),
          to: MOCK_TOKEN,
          data: encodeFunctionData({
            abi: erc20Abi,
            functionName: 'approve',
            args: [MOCK_SPENDER, parseEther('50')],
          }),
        },
        {
          modifier: 'firstLoss',
          role: stringToHex('FIRST_LOSS', { size: 32 }),
          to: MOCK_TOKEN,
          data: encodeFunctionData({
            abi: erc20Abi,
            functionName: 'transfer',
            args: [MOCK_RECIPIENT, parseEther('50')],
          }),
        },
      ],
    },
  ],
};
