//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// CrossChainController
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

export const crossChainControllerAbi = [
  {
    type: 'error',
    inputs: [{ name: 'token', internalType: 'address', type: 'address' }],
    name: 'SafeERC20FailedOperation',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'destinationChainId',
        internalType: 'uint256',
        type: 'uint256',
        indexed: true,
      },
      {
        name: 'bridgeAdapter',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'destinationBridgeAdapter',
        internalType: 'address',
        type: 'address',
        indexed: false,
      },
      { name: 'allowed', internalType: 'bool', type: 'bool', indexed: true },
    ],
    name: 'BridgeAdapterUpdated',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'newConfirmations',
        internalType: 'uint8',
        type: 'uint8',
        indexed: false,
      },
      {
        name: 'chainId',
        internalType: 'uint256',
        type: 'uint256',
        indexed: true,
      },
    ],
    name: 'ConfirmationsUpdated',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'caller',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'token',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      { name: 'to', internalType: 'address', type: 'address', indexed: true },
      {
        name: 'amount',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'ERC20Rescued',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'envelopeId',
        internalType: 'bytes32',
        type: 'bytes32',
        indexed: false,
      },
      {
        name: 'envelope',
        internalType: 'struct Envelope',
        type: 'tuple',
        components: [
          { name: 'nonce', internalType: 'uint256', type: 'uint256' },
          { name: 'origin', internalType: 'address', type: 'address' },
          { name: 'destination', internalType: 'address', type: 'address' },
          { name: 'originChainId', internalType: 'uint256', type: 'uint256' },
          {
            name: 'destinationChainId',
            internalType: 'uint256',
            type: 'uint256',
          },
          { name: 'message', internalType: 'bytes', type: 'bytes' },
        ],
        indexed: false,
      },
      {
        name: 'isDelivered',
        internalType: 'bool',
        type: 'bool',
        indexed: false,
      },
    ],
    name: 'EnvelopeDeliveryAttempted',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'envelopeId',
        internalType: 'bytes32',
        type: 'bytes32',
        indexed: true,
      },
      {
        name: 'envelope',
        internalType: 'struct Envelope',
        type: 'tuple',
        components: [
          { name: 'nonce', internalType: 'uint256', type: 'uint256' },
          { name: 'origin', internalType: 'address', type: 'address' },
          { name: 'destination', internalType: 'address', type: 'address' },
          { name: 'originChainId', internalType: 'uint256', type: 'uint256' },
          {
            name: 'destinationChainId',
            internalType: 'uint256',
            type: 'uint256',
          },
          { name: 'message', internalType: 'bytes', type: 'bytes' },
        ],
        indexed: false,
      },
    ],
    name: 'EnvelopeRegistered',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'oldGuardian',
        internalType: 'address',
        type: 'address',
        indexed: false,
      },
      {
        name: 'newGuardian',
        internalType: 'address',
        type: 'address',
        indexed: false,
      },
    ],
    name: 'GuardianUpdated',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      { name: 'version', internalType: 'uint8', type: 'uint8', indexed: false },
    ],
    name: 'Initialized',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'caller',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      { name: 'to', internalType: 'address', type: 'address', indexed: true },
      {
        name: 'amount',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'NativeTokensRescued',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'invalidTimestamp',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
      {
        name: 'chainId',
        internalType: 'uint256',
        type: 'uint256',
        indexed: true,
      },
    ],
    name: 'NewInvalidation',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'previousOwner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'newOwner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
    ],
    name: 'OwnershipTransferred',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'bridgeAdapter',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      { name: 'allowed', internalType: 'bool', type: 'bool', indexed: true },
      {
        name: 'chainId',
        internalType: 'uint256',
        type: 'uint256',
        indexed: true,
      },
    ],
    name: 'ReceiverBridgeAdaptersUpdated',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'sender',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      { name: 'isApproved', internalType: 'bool', type: 'bool', indexed: true },
    ],
    name: 'SenderUpdated',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'transactionId',
        internalType: 'bytes32',
        type: 'bytes32',
        indexed: false,
      },
      {
        name: 'envelopeId',
        internalType: 'bytes32',
        type: 'bytes32',
        indexed: true,
      },
      {
        name: 'encodedTransaction',
        internalType: 'bytes',
        type: 'bytes',
        indexed: false,
      },
      {
        name: 'destinationChainId',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
      {
        name: 'bridgeAdapter',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'destinationBridgeAdapter',
        internalType: 'address',
        type: 'address',
        indexed: false,
      },
      {
        name: 'adapterSuccessful',
        internalType: 'bool',
        type: 'bool',
        indexed: true,
      },
      {
        name: 'returnData',
        internalType: 'bytes',
        type: 'bytes',
        indexed: false,
      },
    ],
    name: 'TransactionForwardingAttempted',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'transactionId',
        internalType: 'bytes32',
        type: 'bytes32',
        indexed: false,
      },
      {
        name: 'envelopeId',
        internalType: 'bytes32',
        type: 'bytes32',
        indexed: true,
      },
      {
        name: 'originChainId',
        internalType: 'uint256',
        type: 'uint256',
        indexed: true,
      },
      {
        name: 'transaction',
        internalType: 'struct Transaction',
        type: 'tuple',
        components: [
          { name: 'nonce', internalType: 'uint256', type: 'uint256' },
          { name: 'encodedEnvelope', internalType: 'bytes', type: 'bytes' },
        ],
        indexed: false,
      },
      {
        name: 'bridgeAdapter',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'confirmations',
        internalType: 'uint8',
        type: 'uint8',
        indexed: false,
      },
    ],
    name: 'TransactionReceived',
  },
  {
    type: 'function',
    inputs: [
      {
        name: 'bridgeAdaptersInput',
        internalType:
          'struct ICrossChainReceiver.ReceiverBridgeAdapterConfigInput[]',
        type: 'tuple[]',
        components: [
          { name: 'bridgeAdapter', internalType: 'address', type: 'address' },
          { name: 'chainIds', internalType: 'uint256[]', type: 'uint256[]' },
        ],
      },
    ],
    name: 'allowReceiverBridgeAdapters',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [{ name: 'senders', internalType: 'address[]', type: 'address[]' }],
    name: 'approveSenders',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: 'envelope',
        internalType: 'struct Envelope',
        type: 'tuple',
        components: [
          { name: 'nonce', internalType: 'uint256', type: 'uint256' },
          { name: 'origin', internalType: 'address', type: 'address' },
          { name: 'destination', internalType: 'address', type: 'address' },
          { name: 'originChainId', internalType: 'uint256', type: 'uint256' },
          {
            name: 'destinationChainId',
            internalType: 'uint256',
            type: 'uint256',
          },
          { name: 'message', internalType: 'bytes', type: 'bytes' },
        ],
      },
    ],
    name: 'deliverEnvelope',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: 'bridgeAdapters',
        internalType: 'struct ICrossChainForwarder.BridgeAdapterToDisable[]',
        type: 'tuple[]',
        components: [
          { name: 'bridgeAdapter', internalType: 'address', type: 'address' },
          { name: 'chainIds', internalType: 'uint256[]', type: 'uint256[]' },
        ],
      },
    ],
    name: 'disableBridgeAdapters',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: 'bridgeAdapters',
        internalType:
          'struct ICrossChainReceiver.ReceiverBridgeAdapterConfigInput[]',
        type: 'tuple[]',
        components: [
          { name: 'bridgeAdapter', internalType: 'address', type: 'address' },
          { name: 'chainIds', internalType: 'uint256[]', type: 'uint256[]' },
        ],
      },
    ],
    name: 'disallowReceiverBridgeAdapters',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'to', internalType: 'address', type: 'address' },
      { name: 'amount', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'emergencyEtherTransfer',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'erc20Token', internalType: 'address', type: 'address' },
      { name: 'to', internalType: 'address', type: 'address' },
      { name: 'amount', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'emergencyTokenTransfer',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: 'bridgeAdapters',
        internalType:
          'struct ICrossChainForwarder.ForwarderBridgeAdapterConfigInput[]',
        type: 'tuple[]',
        components: [
          {
            name: 'currentChainBridgeAdapter',
            internalType: 'address',
            type: 'address',
          },
          {
            name: 'destinationBridgeAdapter',
            internalType: 'address',
            type: 'address',
          },
          {
            name: 'destinationChainId',
            internalType: 'uint256',
            type: 'uint256',
          },
        ],
      },
    ],
    name: 'enableBridgeAdapters',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'destinationChainId', internalType: 'uint256', type: 'uint256' },
      { name: 'destination', internalType: 'address', type: 'address' },
      { name: 'gasLimit', internalType: 'uint256', type: 'uint256' },
      { name: 'message', internalType: 'bytes', type: 'bytes' },
    ],
    name: 'forwardMessage',
    outputs: [
      { name: '', internalType: 'bytes32', type: 'bytes32' },
      { name: '', internalType: 'bytes32', type: 'bytes32' },
    ],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [{ name: 'chainId', internalType: 'uint256', type: 'uint256' }],
    name: 'getConfigurationByChain',
    outputs: [
      {
        name: '',
        internalType: 'struct ICrossChainReceiver.ReceiverConfiguration',
        type: 'tuple',
        components: [
          {
            name: 'requiredConfirmation',
            internalType: 'uint8',
            type: 'uint8',
          },
          {
            name: 'validityTimestamp',
            internalType: 'uint120',
            type: 'uint120',
          },
        ],
      },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'getCurrentEnvelopeNonce',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'getCurrentTransactionNonce',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: 'envelopeId', internalType: 'bytes32', type: 'bytes32' }],
    name: 'getEnvelopeState',
    outputs: [
      {
        name: '',
        internalType: 'enum ICrossChainReceiver.EnvelopeState',
        type: 'uint8',
      },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      {
        name: 'envelope',
        internalType: 'struct Envelope',
        type: 'tuple',
        components: [
          { name: 'nonce', internalType: 'uint256', type: 'uint256' },
          { name: 'origin', internalType: 'address', type: 'address' },
          { name: 'destination', internalType: 'address', type: 'address' },
          { name: 'originChainId', internalType: 'uint256', type: 'uint256' },
          {
            name: 'destinationChainId',
            internalType: 'uint256',
            type: 'uint256',
          },
          { name: 'message', internalType: 'bytes', type: 'bytes' },
        ],
      },
    ],
    name: 'getEnvelopeState',
    outputs: [
      {
        name: '',
        internalType: 'enum ICrossChainReceiver.EnvelopeState',
        type: 'uint8',
      },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: 'chainId', internalType: 'uint256', type: 'uint256' }],
    name: 'getForwarderBridgeAdaptersByChain',
    outputs: [
      {
        name: '',
        internalType: 'struct ICrossChainForwarder.ChainIdBridgeConfig[]',
        type: 'tuple[]',
        components: [
          {
            name: 'destinationBridgeAdapter',
            internalType: 'address',
            type: 'address',
          },
          {
            name: 'currentChainBridgeAdapter',
            internalType: 'address',
            type: 'address',
          },
        ],
      },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: 'chainId', internalType: 'uint256', type: 'uint256' }],
    name: 'getReceiverBridgeAdaptersByChain',
    outputs: [{ name: '', internalType: 'address[]', type: 'address[]' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'getSupportedChains',
    outputs: [{ name: '', internalType: 'uint256[]', type: 'uint256[]' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      {
        name: 'transaction',
        internalType: 'struct Transaction',
        type: 'tuple',
        components: [
          { name: 'nonce', internalType: 'uint256', type: 'uint256' },
          { name: 'encodedEnvelope', internalType: 'bytes', type: 'bytes' },
        ],
      },
    ],
    name: 'getTransactionState',
    outputs: [
      {
        name: '',
        internalType:
          'struct ICrossChainReceiver.TransactionStateWithoutAdapters',
        type: 'tuple',
        components: [
          { name: 'confirmations', internalType: 'uint8', type: 'uint8' },
          { name: 'firstBridgedAt', internalType: 'uint120', type: 'uint120' },
        ],
      },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'transactionId', internalType: 'bytes32', type: 'bytes32' },
    ],
    name: 'getTransactionState',
    outputs: [
      {
        name: '',
        internalType:
          'struct ICrossChainReceiver.TransactionStateWithoutAdapters',
        type: 'tuple',
        components: [
          { name: 'confirmations', internalType: 'uint8', type: 'uint8' },
          { name: 'firstBridgedAt', internalType: 'uint120', type: 'uint120' },
        ],
      },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'guardian',
    outputs: [{ name: '', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'owner', internalType: 'address', type: 'address' },
      { name: 'guardian', internalType: 'address', type: 'address' },
      {
        name: 'initialRequiredConfirmations',
        internalType: 'struct ICrossChainReceiver.ConfirmationInput[]',
        type: 'tuple[]',
        components: [
          { name: 'chainId', internalType: 'uint256', type: 'uint256' },
          {
            name: 'requiredConfirmations',
            internalType: 'uint8',
            type: 'uint8',
          },
        ],
      },
      {
        name: 'receiverBridgeAdaptersToAllow',
        internalType:
          'struct ICrossChainReceiver.ReceiverBridgeAdapterConfigInput[]',
        type: 'tuple[]',
        components: [
          { name: 'bridgeAdapter', internalType: 'address', type: 'address' },
          { name: 'chainIds', internalType: 'uint256[]', type: 'uint256[]' },
        ],
      },
      {
        name: 'forwarderBridgeAdaptersToEnable',
        internalType:
          'struct ICrossChainForwarder.ForwarderBridgeAdapterConfigInput[]',
        type: 'tuple[]',
        components: [
          {
            name: 'currentChainBridgeAdapter',
            internalType: 'address',
            type: 'address',
          },
          {
            name: 'destinationBridgeAdapter',
            internalType: 'address',
            type: 'address',
          },
          {
            name: 'destinationChainId',
            internalType: 'uint256',
            type: 'uint256',
          },
        ],
      },
      {
        name: 'sendersToApprove',
        internalType: 'address[]',
        type: 'address[]',
      },
    ],
    name: 'initialize',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: 'envelope',
        internalType: 'struct Envelope',
        type: 'tuple',
        components: [
          { name: 'nonce', internalType: 'uint256', type: 'uint256' },
          { name: 'origin', internalType: 'address', type: 'address' },
          { name: 'destination', internalType: 'address', type: 'address' },
          { name: 'originChainId', internalType: 'uint256', type: 'uint256' },
          {
            name: 'destinationChainId',
            internalType: 'uint256',
            type: 'uint256',
          },
          { name: 'message', internalType: 'bytes', type: 'bytes' },
        ],
      },
    ],
    name: 'isEnvelopeRegistered',
    outputs: [{ name: '', internalType: 'bool', type: 'bool' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: 'envelopeId', internalType: 'bytes32', type: 'bytes32' }],
    name: 'isEnvelopeRegistered',
    outputs: [{ name: '', internalType: 'bool', type: 'bool' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'bridgeAdapter', internalType: 'address', type: 'address' },
      { name: 'chainId', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'isReceiverBridgeAdapterAllowed',
    outputs: [{ name: '', internalType: 'bool', type: 'bool' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: 'sender', internalType: 'address', type: 'address' }],
    name: 'isSenderApproved',
    outputs: [{ name: '', internalType: 'bool', type: 'bool' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'transactionId', internalType: 'bytes32', type: 'bytes32' },
    ],
    name: 'isTransactionForwarded',
    outputs: [{ name: '', internalType: 'bool', type: 'bool' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      {
        name: 'transaction',
        internalType: 'struct Transaction',
        type: 'tuple',
        components: [
          { name: 'nonce', internalType: 'uint256', type: 'uint256' },
          { name: 'encodedEnvelope', internalType: 'bytes', type: 'bytes' },
        ],
      },
    ],
    name: 'isTransactionForwarded',
    outputs: [{ name: '', internalType: 'bool', type: 'bool' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'transactionId', internalType: 'bytes32', type: 'bytes32' },
      { name: 'bridgeAdapter', internalType: 'address', type: 'address' },
    ],
    name: 'isTransactionReceivedByAdapter',
    outputs: [{ name: '', internalType: 'bool', type: 'bool' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'owner',
    outputs: [{ name: '', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'encodedTransaction', internalType: 'bytes', type: 'bytes' },
      { name: 'originChainId', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'receiveCrossChainMessage',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [{ name: 'senders', internalType: 'address[]', type: 'address[]' }],
    name: 'removeSenders',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [],
    name: 'renounceOwnership',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: 'envelope',
        internalType: 'struct Envelope',
        type: 'tuple',
        components: [
          { name: 'nonce', internalType: 'uint256', type: 'uint256' },
          { name: 'origin', internalType: 'address', type: 'address' },
          { name: 'destination', internalType: 'address', type: 'address' },
          { name: 'originChainId', internalType: 'uint256', type: 'uint256' },
          {
            name: 'destinationChainId',
            internalType: 'uint256',
            type: 'uint256',
          },
          { name: 'message', internalType: 'bytes', type: 'bytes' },
        ],
      },
      { name: 'gasLimit', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'retryEnvelope',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'encodedTransaction', internalType: 'bytes', type: 'bytes' },
      { name: 'gasLimit', internalType: 'uint256', type: 'uint256' },
      {
        name: 'bridgeAdaptersToRetry',
        internalType: 'address[]',
        type: 'address[]',
      },
    ],
    name: 'retryTransaction',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [{ name: 'newOwner', internalType: 'address', type: 'address' }],
    name: 'transferOwnership',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: 'newConfirmations',
        internalType: 'struct ICrossChainReceiver.ConfirmationInput[]',
        type: 'tuple[]',
        components: [
          { name: 'chainId', internalType: 'uint256', type: 'uint256' },
          {
            name: 'requiredConfirmations',
            internalType: 'uint8',
            type: 'uint8',
          },
        ],
      },
    ],
    name: 'updateConfirmations',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [{ name: 'newGuardian', internalType: 'address', type: 'address' }],
    name: 'updateGuardian',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: 'newValidityTimestamp',
        internalType: 'struct ICrossChainReceiver.ValidityTimestampInput[]',
        type: 'tuple[]',
        components: [
          { name: 'chainId', internalType: 'uint256', type: 'uint256' },
          {
            name: 'validityTimestamp',
            internalType: 'uint120',
            type: 'uint120',
          },
        ],
      },
    ],
    name: 'updateMessagesValidityTimestamp',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [],
    name: 'whoCanRescue',
    outputs: [{ name: '', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  { type: 'receive', stateMutability: 'payable' },
] as const;
