import { CHAINS } from '@lidofinance/lido-ethereum-sdk';

/**
 * Etherscan search topics
 * Governance: 0xc73be659241aade67e9a059bcf21494955018b213dbd1179054ccf928b13f3b6
 * Escrow: 0xc0f1a18e08c85cf22fa704235a03f65fb5cbb6865d48842e4841dd524a2f4fa6
 */

export const HISTORICAL_ADDRESSES = {
  [CHAINS.Hoodi]: {
    governanceAddresses: [
      '0x4d12b9f6aCAB54FF6a3a776BA3b8724D9B77845F',
      '0xf1fbb8360c19830228260ed5bb432476a9d4897a',
      '0x9CAaCCc62c66d817CC59c44780D1b722359795bF',
    ],
    emergencyProtectedTimelockAddress:
      '0x0A5E22782C0Bd4AddF10D771f0bF0406B038282d',
    escrowAddresses: [
      '0x0ab2ebf304e41bcc5db37bf0a3fdb83faa19324e',
      '0x781afe6c8d768ceaa9a97f2a75714e80ae0e83b9',
      '0x5e2EE9DCBE8C9433F22Dd3c5EFDe0Af6DC293405',
      '0xf41BF095A14b18ec6213586D9Fa91c0aB9825B89', // test VS address
      '0xE7d84eb6e31f8663469e79270c728dbc48C3fc40', // test VS address
    ],
  },
  [CHAINS.Mainnet]: {
    governanceAddresses: [
      '0xC1db28B3301331277e307FDCfF8DE28242A4486E',
      '0x553337946F2FAb8911774b20025fa776B76a7CcE',
      '0xcdf49b058d606ad34c5789fd8c3bf8b3e54ba2db',
      '0x75850938c1aa50b8cc6eb3c00995759dc1425ae6',
    ],
    emergencyProtectedTimelockAddress:
      '0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316',
    escrowAddresses: ['0xa8f14d033f377779274ae016584a05bf14dccaf8'],
  },
};
