//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// ExecuteTreasuryRoleTransactions
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

export const executeTreasuryRoleTransactionsAbi = [
  {
    type: 'constructor',
    inputs: [
      {
        name: '_config',
        internalType: 'struct ExecuteTreasuryRoleTransactions.Config',
        type: 'tuple',
        components: [
          { name: 'trustedCaller', internalType: 'address', type: 'address' },
          {
            name: 'evmScriptExecutor',
            internalType: 'address',
            type: 'address',
          },
          { name: 'emergencySafe', internalType: 'address', type: 'address' },
          { name: 'voting', internalType: 'address', type: 'address' },
          {
            name: 'operatorModifier',
            internalType: 'address',
            type: 'address',
          },
          { name: 'safetyModifier', internalType: 'address', type: 'address' },
          { name: 'ordersModifier', internalType: 'address', type: 'address' },
          {
            name: 'firstLossModifier',
            internalType: 'address',
            type: 'address',
          },
        ],
      },
    ],
    stateMutability: 'nonpayable',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'counter',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
      { name: 'by', internalType: 'address', type: 'address', indexed: false },
    ],
    name: 'CounterRaised',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'version',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'PolicyVersionSet',
  },
  {
    type: 'function',
    inputs: [],
    name: 'MAX_WRITES',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'addressBook',
    outputs: [{ name: '', internalType: 'bytes', type: 'bytes' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: '_evmScriptCallData', internalType: 'bytes', type: 'bytes' },
    ],
    name: 'applyMotion',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [],
    name: 'counter',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: '_creator', internalType: 'address', type: 'address' },
      { name: '_evmScriptCallData', internalType: 'bytes', type: 'bytes' },
    ],
    name: 'createEVMScript',
    outputs: [{ name: '', internalType: 'bytes', type: 'bytes' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: '_evmScriptCallData', internalType: 'bytes', type: 'bytes' },
    ],
    name: 'decodeEVMScriptCallData',
    outputs: [
      { name: 'motionCounter', internalType: 'uint256', type: 'uint256' },
      { name: 'motionPolicyVersion', internalType: 'uint256', type: 'uint256' },
      {
        name: 'writes',
        internalType: 'struct ExecuteTreasuryRoleTransactions.Write[]',
        type: 'tuple[]',
        components: [
          { name: 'modifier_', internalType: 'address', type: 'address' },
          { name: 'role', internalType: 'bytes32', type: 'bytes32' },
          { name: 'to', internalType: 'address', type: 'address' },
          { name: 'data', internalType: 'bytes', type: 'bytes' },
        ],
      },
    ],
    stateMutability: 'pure',
  },
  {
    type: 'function',
    inputs: [],
    name: 'emergencySafe',
    outputs: [{ name: '', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'evmScriptExecutor',
    outputs: [{ name: '', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'firstLossModifier',
    outputs: [{ name: '', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'operatorModifier',
    outputs: [{ name: '', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'ordersModifier',
    outputs: [{ name: '', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'policyVersion',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'raiseCounter',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [],
    name: 'safetyModifier',
    outputs: [{ name: '', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'trustedCaller',
    outputs: [{ name: '', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'voting',
    outputs: [{ name: '', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
] as const;
