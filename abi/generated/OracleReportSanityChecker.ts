//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// OracleReportSanityChecker
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

export const oracleReportSanityCheckerAbi = [
  {
    type: 'constructor',
    inputs: [
      { name: '_lidoLocator', internalType: 'address', type: 'address' },
      { name: '_accounting', internalType: 'address', type: 'address' },
      { name: '_admin', internalType: 'address', type: 'address' },
      {
        name: '_limitsList',
        internalType: 'struct LimitsList',
        type: 'tuple',
        components: [
          {
            name: 'exitedEthAmountPerDayLimit',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'appearedEthAmountPerDayLimit',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'annualBalanceIncreaseBPLimit',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'simulatedShareRateDeviationBPLimit',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'maxBalanceExitRequestedPerReportInEth',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'maxEffectiveBalanceWeightWCType01',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'maxEffectiveBalanceWeightWCType02',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'maxItemsPerExtraDataTransaction',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'maxNodeOperatorsPerExtraDataItem',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'requestTimestampMargin',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'maxPositiveTokenRebase',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'maxCLBalanceDecreaseBP',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'clBalanceOraclesErrorUpperBPLimit',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'consolidationEthAmountPerDayLimit',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'exitedValidatorEthAmountLimit',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'externalPendingBalanceCapEth',
            internalType: 'uint256',
            type: 'uint256',
          },
        ],
      },
    ],
    stateMutability: 'nonpayable',
  },
  { type: 'error', inputs: [], name: 'AdminCannotBeZero' },
  {
    type: 'error',
    inputs: [
      { name: 'value', internalType: 'uint256', type: 'uint256' },
      { name: 'maxValue', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'BasisPointsOverflow',
  },
  { type: 'error', inputs: [], name: 'CalledNotFromAccounting' },
  {
    type: 'error',
    inputs: [
      { name: 'limitPerDay', internalType: 'uint256', type: 'uint256' },
      { name: 'exitedPerDay', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'ExitedEthAmountPerDayLimitExceeded',
  },
  {
    type: 'error',
    inputs: [
      { name: 'expected', internalType: 'uint256', type: 'uint256' },
      { name: 'actual', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'InconsistentValidatorsBalanceByModule',
  },
  {
    type: 'error',
    inputs: [
      { name: 'negativeCLRebaseSum', internalType: 'uint256', type: 'uint256' },
      {
        name: 'maxNegativeCLRebaseSum',
        internalType: 'uint256',
        type: 'uint256',
      },
    ],
    name: 'IncorrectCLBalanceDecrease',
  },
  {
    type: 'error',
    inputs: [
      { name: 'annualBalanceDiff', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'IncorrectCLBalanceIncrease',
  },
  {
    type: 'error',
    inputs: [
      {
        name: 'withdrawalVaultBalance',
        internalType: 'uint256',
        type: 'uint256',
      },
      {
        name: 'lastWithdrawalVaultBalanceAfterTransfer',
        internalType: 'uint256',
        type: 'uint256',
      },
    ],
    name: 'IncorrectCLWithdrawalsVaultBalance',
  },
  {
    type: 'error',
    inputs: [
      {
        name: 'actualELRewardsVaultBalance',
        internalType: 'uint256',
        type: 'uint256',
      },
    ],
    name: 'IncorrectELRewardsVaultBalance',
  },
  {
    type: 'error',
    inputs: [
      { name: 'value', internalType: 'uint256', type: 'uint256' },
      { name: 'minAllowedValue', internalType: 'uint256', type: 'uint256' },
      { name: 'maxAllowedValue', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'IncorrectLimitValue',
  },
  {
    type: 'error',
    inputs: [
      {
        name: 'requestCreationTimestamp',
        internalType: 'uint256',
        type: 'uint256',
      },
    ],
    name: 'IncorrectRequestFinalization',
  },
  {
    type: 'error',
    inputs: [
      { name: 'actualSharesToBurn', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'IncorrectSharesRequestedToBurn',
  },
  {
    type: 'error',
    inputs: [
      { name: 'simulatedShareRate', internalType: 'uint256', type: 'uint256' },
      { name: 'actualShareRate', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'IncorrectSimulatedShareRate',
  },
  {
    type: 'error',
    inputs: [
      { name: 'maxBalanceSum', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'IncorrectSumOfExitBalancePerReport',
  },
  {
    type: 'error',
    inputs: [
      { name: 'maxAllowed', internalType: 'uint256', type: 'uint256' },
      { name: 'actual', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'IncorrectTotalActivatedBalance',
  },
  {
    type: 'error',
    inputs: [
      { name: 'maxAllowed', internalType: 'uint256', type: 'uint256' },
      { name: 'actual', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'IncorrectTotalCLBalanceIncrease',
  },
  {
    type: 'error',
    inputs: [
      { name: 'maxAllowed', internalType: 'uint256', type: 'uint256' },
      { name: 'actual', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'IncorrectTotalModuleValidatorsBalanceIncrease',
  },
  {
    type: 'error',
    inputs: [
      { name: 'maxAllowed', internalType: 'uint256', type: 'uint256' },
      { name: 'actual', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'IncorrectTotalPendingBalance',
  },
  {
    type: 'error',
    inputs: [
      {
        name: 'actualWithdrawalVaultBalance',
        internalType: 'uint256',
        type: 'uint256',
      },
    ],
    name: 'IncorrectWithdrawalsVaultBalance',
  },
  {
    type: 'error',
    inputs: [
      {
        name: 'withdrawalVaultBalance',
        internalType: 'uint256',
        type: 'uint256',
      },
      {
        name: 'withdrawalsVaultTransfer',
        internalType: 'uint256',
        type: 'uint256',
      },
    ],
    name: 'IncorrectWithdrawalsVaultTransfer',
  },
  { type: 'error', inputs: [], name: 'InvalidClBalancesData' },
  { type: 'error', inputs: [], name: 'MigrationAlreadyDone' },
  {
    type: 'error',
    inputs: [
      { name: 'reportedValue', internalType: 'uint256', type: 'uint256' },
      { name: 'provedValue', internalType: 'uint256', type: 'uint256' },
      { name: 'limitBP', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'NegativeRebaseFailedCLBalanceMismatch',
  },
  {
    type: 'error',
    inputs: [],
    name: 'NegativeRebaseFailedSecondOpinionReportIsNotReady',
  },
  {
    type: 'error',
    inputs: [
      { name: 'reportedValue', internalType: 'uint256', type: 'uint256' },
      { name: 'provedValue', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'NegativeRebaseFailedWithdrawalVaultBalanceMismatch',
  },
  { type: 'error', inputs: [], name: 'NegativeTotalPooledEther' },
  { type: 'error', inputs: [], name: 'TooHighTokenRebaseLimit' },
  { type: 'error', inputs: [], name: 'TooLowTokenRebaseLimit' },
  {
    type: 'error',
    inputs: [
      { name: 'maxItemsCount', internalType: 'uint256', type: 'uint256' },
      { name: 'receivedItemsCount', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'TooManyItemsPerExtraDataTransaction',
  },
  {
    type: 'error',
    inputs: [
      { name: 'itemIndex', internalType: 'uint256', type: 'uint256' },
      { name: 'nodeOpsCount', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'TooManyNodeOpsPerExtraDataItem',
  },
  {
    type: 'error',
    inputs: [
      { name: 'actual', internalType: 'uint256', type: 'uint256' },
      { name: 'expected', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'UnexpectedLidoVersion',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'annualBalanceIncreaseBPLimit',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'AnnualBalanceIncreaseBPLimitSet',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'appearedEthAmountPerDayLimit',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'AppearedEthAmountPerDayLimitSet',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'clBalance',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
      {
        name: 'clWithdrawals',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'BaselineSnapshotMigrated',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'clBalanceOraclesErrorUpperBPLimit',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'CLBalanceOraclesErrorUpperBPLimitSet',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'consolidationEthAmountPerDayLimit',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'ConsolidationEthAmountPerDayLimitSet',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'exitedEthAmountPerDayLimit',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'ExitedEthAmountPerDayLimitSet',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'exitedValidatorEthAmountLimit',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'ExitedValidatorEthAmountLimitSet',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'externalPendingBalanceCapEth',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'ExternalPendingBalanceCapEthSet',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'maxBalanceExitRequestedPerReportInEth',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'MaxBalanceExitRequestedPerReportInEthSet',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'maxCLBalanceDecreaseBP',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'MaxCLBalanceDecreaseBPSet',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'maxEffectiveBalanceWeightWCType01',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'MaxEffectiveBalanceWeightWCType01Set',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'maxEffectiveBalanceWeightWCType02',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'MaxEffectiveBalanceWeightWCType02Set',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'maxItemsPerExtraDataTransaction',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'MaxItemsPerExtraDataTransactionSet',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'maxNodeOperatorsPerExtraDataItem',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'MaxNodeOperatorsPerExtraDataItemSet',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'maxPositiveTokenRebase',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'MaxPositiveTokenRebaseSet',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'refSlot',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
      {
        name: 'clTotalBalance',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
      {
        name: 'clBalanceDecrease',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
      {
        name: 'maxAllowedDecrease',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'NegativeCLRebaseAccepted',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'refSlot',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
      {
        name: 'clBalanceWei',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
      {
        name: 'withdrawalVaultBalance',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'NegativeCLRebaseConfirmed',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'requestTimestampMargin',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'RequestTimestampMarginSet',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      { name: 'role', internalType: 'bytes32', type: 'bytes32', indexed: true },
      {
        name: 'previousAdminRole',
        internalType: 'bytes32',
        type: 'bytes32',
        indexed: true,
      },
      {
        name: 'newAdminRole',
        internalType: 'bytes32',
        type: 'bytes32',
        indexed: true,
      },
    ],
    name: 'RoleAdminChanged',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      { name: 'role', internalType: 'bytes32', type: 'bytes32', indexed: true },
      {
        name: 'account',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'sender',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
    ],
    name: 'RoleGranted',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      { name: 'role', internalType: 'bytes32', type: 'bytes32', indexed: true },
      {
        name: 'account',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'sender',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
    ],
    name: 'RoleRevoked',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'secondOpinionOracle',
        internalType: 'contract ISecondOpinionOracle',
        type: 'address',
        indexed: true,
      },
    ],
    name: 'SecondOpinionOracleChanged',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'simulatedShareRateDeviationBPLimit',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'SimulatedShareRateDeviationBPLimitSet',
  },
  {
    type: 'function',
    inputs: [],
    name: 'ALL_LIMITS_MANAGER_ROLE',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'ANNUAL_BALANCE_INCREASE_LIMIT_MANAGER_ROLE',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'APPEARED_ETH_AMOUNT_PER_DAY_LIMIT_MANAGER_ROLE',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'CONSOLIDATION_ETH_AMOUNT_PER_DAY_LIMIT_MANAGER_ROLE',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'DEFAULT_ADMIN_ROLE',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'EXITED_ETH_AMOUNT_PER_DAY_LIMIT_MANAGER_ROLE',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'EXITED_VALIDATOR_ETH_AMOUNT_LIMIT_MANAGER_ROLE',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'EXTERNAL_PENDING_BALANCE_CAP_MANAGER_ROLE',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'MAX_BALANCE_EXIT_REQUESTED_PER_REPORT_IN_ETH_ROLE',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'MAX_CL_BALANCE_DECREASE_MANAGER_ROLE',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'MAX_EFFECTIVE_BALANCE_WEIGHTS_MANAGER_ROLE',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'MAX_ITEMS_PER_EXTRA_DATA_TRANSACTION_ROLE',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'MAX_NODE_OPERATORS_PER_EXTRA_DATA_ITEM_ROLE',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'MAX_POSITIVE_TOKEN_REBASE_MANAGER_ROLE',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'REQUEST_TIMESTAMP_MARGIN_MANAGER_ROLE',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'SECOND_OPINION_MANAGER_ROLE',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'SHARE_RATE_DEVIATION_LIMIT_MANAGER_ROLE',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: '_timeElapsed', internalType: 'uint256', type: 'uint256' },
      {
        name: '_preCLValidatorsBalance',
        internalType: 'uint256',
        type: 'uint256',
      },
      {
        name: '_preCLPendingBalance',
        internalType: 'uint256',
        type: 'uint256',
      },
      {
        name: '_postCLValidatorsBalance',
        internalType: 'uint256',
        type: 'uint256',
      },
      {
        name: '_postCLPendingBalance',
        internalType: 'uint256',
        type: 'uint256',
      },
      {
        name: '_withdrawalVaultBalance',
        internalType: 'uint256',
        type: 'uint256',
      },
      {
        name: '_elRewardsVaultBalance',
        internalType: 'uint256',
        type: 'uint256',
      },
      {
        name: '_sharesRequestedToBurn',
        internalType: 'uint256',
        type: 'uint256',
      },
      { name: '_deposits', internalType: 'uint256', type: 'uint256' },
      {
        name: '_withdrawalsVaultTransfer',
        internalType: 'uint256',
        type: 'uint256',
      },
    ],
    name: 'checkAccountingOracleReport',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: '_maxBalanceExitRequestedPerReportInEth',
        internalType: 'uint256',
        type: 'uint256',
      },
    ],
    name: 'checkExitBusOracleReport',
    outputs: [],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      {
        name: '_newlyExitedValidatorsCount',
        internalType: 'uint256',
        type: 'uint256',
      },
      { name: '_timeElapsed', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'checkExitedValidatorsCount',
    outputs: [],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      {
        name: '_extraDataListItemsCount',
        internalType: 'uint256',
        type: 'uint256',
      },
    ],
    name: 'checkExtraDataItemsCountPerTransaction',
    outputs: [],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      {
        name: '_stakingModuleIdsWithUpdatedBalance',
        internalType: 'uint256[]',
        type: 'uint256[]',
      },
      {
        name: '_validatorBalancesWeiByStakingModule',
        internalType: 'uint256[]',
        type: 'uint256[]',
      },
      {
        name: '_preCLValidatorsBalanceWei',
        internalType: 'uint256',
        type: 'uint256',
      },
      {
        name: '_preCLPendingBalanceWei',
        internalType: 'uint256',
        type: 'uint256',
      },
      {
        name: '_postCLValidatorsBalanceWei',
        internalType: 'uint256',
        type: 'uint256',
      },
      {
        name: '_postCLPendingBalanceWei',
        internalType: 'uint256',
        type: 'uint256',
      },
      { name: '_depositsWei', internalType: 'uint256', type: 'uint256' },
      { name: '_timeElapsed', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'checkModuleAndCLBalancesChangeRates',
    outputs: [],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: '_itemIndex', internalType: 'uint256', type: 'uint256' },
      { name: '_nodeOperatorsCount', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'checkNodeOperatorsPerExtraDataItemCount',
    outputs: [],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: '_postInternalEther', internalType: 'uint256', type: 'uint256' },
      { name: '_postInternalShares', internalType: 'uint256', type: 'uint256' },
      { name: '_etherToFinalizeWQ', internalType: 'uint256', type: 'uint256' },
      {
        name: '_sharesToBurnForWithdrawals',
        internalType: 'uint256',
        type: 'uint256',
      },
      { name: '_simulatedShareRate', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'checkSimulatedShareRate',
    outputs: [],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      {
        name: '_lastFinalizableRequestId',
        internalType: 'uint256',
        type: 'uint256',
      },
      { name: '_reportTimestamp', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'checkWithdrawalQueueOracleReport',
    outputs: [],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'getLidoLocator',
    outputs: [{ name: '', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'getMaxCLBalanceDecreaseBP',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'getMaxEffectiveBalanceWeightWCType01',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'getMaxEffectiveBalanceWeightWCType02',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'getMaxPositiveTokenRebase',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'getOracleReportLimits',
    outputs: [
      {
        name: '',
        internalType: 'struct LimitsList',
        type: 'tuple',
        components: [
          {
            name: 'exitedEthAmountPerDayLimit',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'appearedEthAmountPerDayLimit',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'annualBalanceIncreaseBPLimit',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'simulatedShareRateDeviationBPLimit',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'maxBalanceExitRequestedPerReportInEth',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'maxEffectiveBalanceWeightWCType01',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'maxEffectiveBalanceWeightWCType02',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'maxItemsPerExtraDataTransaction',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'maxNodeOperatorsPerExtraDataItem',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'requestTimestampMargin',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'maxPositiveTokenRebase',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'maxCLBalanceDecreaseBP',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'clBalanceOraclesErrorUpperBPLimit',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'consolidationEthAmountPerDayLimit',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'exitedValidatorEthAmountLimit',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'externalPendingBalanceCapEth',
            internalType: 'uint256',
            type: 'uint256',
          },
        ],
      },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'getReportDataCount',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: 'role', internalType: 'bytes32', type: 'bytes32' }],
    name: 'getRoleAdmin',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'role', internalType: 'bytes32', type: 'bytes32' },
      { name: 'index', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'getRoleMember',
    outputs: [{ name: '', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: 'role', internalType: 'bytes32', type: 'bytes32' }],
    name: 'getRoleMemberCount',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'role', internalType: 'bytes32', type: 'bytes32' },
      { name: 'account', internalType: 'address', type: 'address' },
    ],
    name: 'grantRole',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'role', internalType: 'bytes32', type: 'bytes32' },
      { name: 'account', internalType: 'address', type: 'address' },
    ],
    name: 'hasRole',
    outputs: [{ name: '', internalType: 'bool', type: 'bool' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'isPostMigrationFirstReportDone',
    outputs: [{ name: '', internalType: 'bool', type: 'bool' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'lastReportTimestamp',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'lastVaultBalanceAfterTransfer',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'migrateBaselineSnapshot',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'role', internalType: 'bytes32', type: 'bytes32' },
      { name: 'account', internalType: 'address', type: 'address' },
    ],
    name: 'renounceRole',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    name: 'reportData',
    outputs: [
      { name: 'timestamp', internalType: 'uint64', type: 'uint64' },
      { name: 'clBalance', internalType: 'uint128', type: 'uint128' },
      { name: 'deposits', internalType: 'uint128', type: 'uint128' },
      { name: 'clWithdrawals', internalType: 'uint128', type: 'uint128' },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'role', internalType: 'bytes32', type: 'bytes32' },
      { name: 'account', internalType: 'address', type: 'address' },
    ],
    name: 'revokeRole',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [],
    name: 'secondOpinionOracle',
    outputs: [
      {
        name: '',
        internalType: 'contract ISecondOpinionOracle',
        type: 'address',
      },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      {
        name: '_annualBalanceIncreaseBPLimit',
        internalType: 'uint256',
        type: 'uint256',
      },
    ],
    name: 'setAnnualBalanceIncreaseBPLimit',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: '_appearedEthAmountPerDayLimit',
        internalType: 'uint256',
        type: 'uint256',
      },
    ],
    name: 'setAppearedEthAmountPerDayLimit',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: '_consolidationEthAmountPerDayLimit',
        internalType: 'uint256',
        type: 'uint256',
      },
    ],
    name: 'setConsolidationEthAmountPerDayLimit',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: '_exitedEthAmountPerDayLimit',
        internalType: 'uint256',
        type: 'uint256',
      },
    ],
    name: 'setExitedEthAmountPerDayLimit',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: '_exitedValidatorEthAmountLimit',
        internalType: 'uint256',
        type: 'uint256',
      },
    ],
    name: 'setExitedValidatorEthAmountLimit',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: '_externalPendingBalanceCapEth',
        internalType: 'uint256',
        type: 'uint256',
      },
    ],
    name: 'setExternalPendingBalanceCapEth',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: '_maxBalanceExitRequestedPerReportInEth',
        internalType: 'uint256',
        type: 'uint256',
      },
    ],
    name: 'setMaxBalanceExitRequestedPerReportInEth',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: '_maxCLBalanceDecreaseBP',
        internalType: 'uint256',
        type: 'uint256',
      },
    ],
    name: 'setMaxCLBalanceDecreaseBP',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: '_maxEffectiveBalanceWeightWCType01',
        internalType: 'uint256',
        type: 'uint256',
      },
    ],
    name: 'setMaxEffectiveBalanceWeightWCType01',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: '_maxEffectiveBalanceWeightWCType02',
        internalType: 'uint256',
        type: 'uint256',
      },
    ],
    name: 'setMaxEffectiveBalanceWeightWCType02',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: '_maxItemsPerExtraDataTransaction',
        internalType: 'uint256',
        type: 'uint256',
      },
    ],
    name: 'setMaxItemsPerExtraDataTransaction',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: '_maxNodeOperatorsPerExtraDataItem',
        internalType: 'uint256',
        type: 'uint256',
      },
    ],
    name: 'setMaxNodeOperatorsPerExtraDataItem',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: '_maxPositiveTokenRebase',
        internalType: 'uint256',
        type: 'uint256',
      },
    ],
    name: 'setMaxPositiveTokenRebase',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: '_limitsList',
        internalType: 'struct LimitsList',
        type: 'tuple',
        components: [
          {
            name: 'exitedEthAmountPerDayLimit',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'appearedEthAmountPerDayLimit',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'annualBalanceIncreaseBPLimit',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'simulatedShareRateDeviationBPLimit',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'maxBalanceExitRequestedPerReportInEth',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'maxEffectiveBalanceWeightWCType01',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'maxEffectiveBalanceWeightWCType02',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'maxItemsPerExtraDataTransaction',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'maxNodeOperatorsPerExtraDataItem',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'requestTimestampMargin',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'maxPositiveTokenRebase',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'maxCLBalanceDecreaseBP',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'clBalanceOraclesErrorUpperBPLimit',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'consolidationEthAmountPerDayLimit',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'exitedValidatorEthAmountLimit',
            internalType: 'uint256',
            type: 'uint256',
          },
          {
            name: 'externalPendingBalanceCapEth',
            internalType: 'uint256',
            type: 'uint256',
          },
        ],
      },
      {
        name: '_secondOpinionOracle',
        internalType: 'contract ISecondOpinionOracle',
        type: 'address',
      },
    ],
    name: 'setOracleReportLimits',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: '_requestTimestampMargin',
        internalType: 'uint256',
        type: 'uint256',
      },
    ],
    name: 'setRequestTimestampMargin',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: '_secondOpinionOracle',
        internalType: 'contract ISecondOpinionOracle',
        type: 'address',
      },
      {
        name: '_clBalanceOraclesErrorUpperBPLimit',
        internalType: 'uint256',
        type: 'uint256',
      },
    ],
    name: 'setSecondOpinionOracleAndCLBalanceUpperMargin',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: '_simulatedShareRateDeviationBPLimit',
        internalType: 'uint256',
        type: 'uint256',
      },
    ],
    name: 'setSimulatedShareRateDeviationBPLimit',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: '_preInternalEther', internalType: 'uint256', type: 'uint256' },
      { name: '_preInternalShares', internalType: 'uint256', type: 'uint256' },
      { name: '_preCLBalance', internalType: 'uint256', type: 'uint256' },
      { name: '_postCLBalance', internalType: 'uint256', type: 'uint256' },
      {
        name: '_withdrawalVaultBalance',
        internalType: 'uint256',
        type: 'uint256',
      },
      {
        name: '_elRewardsVaultBalance',
        internalType: 'uint256',
        type: 'uint256',
      },
      {
        name: '_sharesRequestedToBurn',
        internalType: 'uint256',
        type: 'uint256',
      },
      {
        name: '_etherToLockForWithdrawals',
        internalType: 'uint256',
        type: 'uint256',
      },
      {
        name: '_newSharesToBurnForWithdrawals',
        internalType: 'uint256',
        type: 'uint256',
      },
    ],
    name: 'smoothenTokenRebase',
    outputs: [
      { name: 'withdrawals', internalType: 'uint256', type: 'uint256' },
      { name: 'elRewards', internalType: 'uint256', type: 'uint256' },
      { name: 'sharesFromWQToBurn', internalType: 'uint256', type: 'uint256' },
      { name: 'sharesToBurn', internalType: 'uint256', type: 'uint256' },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: 'interfaceId', internalType: 'bytes4', type: 'bytes4' }],
    name: 'supportsInterface',
    outputs: [{ name: '', internalType: 'bool', type: 'bool' }],
    stateMutability: 'view',
  },
] as const;
