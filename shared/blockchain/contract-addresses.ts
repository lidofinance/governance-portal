import { CHAINS } from '@lidofinance/lido-ethereum-sdk';
import { ChainAddressMap } from './types';

export const LDOToken: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x5A98FcBEA516Cf06857215779Fd812CA3beF1B32',
  [CHAINS.Hoodi]: {
    actual: '0xEf2573966D009CcEA0Fc74451dee2193564198dc',
    test: '0xB8799DAc7A87a3580D6984c8f4cC596520dCf2F2',
  },
};

export const TokenManager: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xf73a1260d222f447210581ddf212d915c09a3249',
  [CHAINS.Hoodi]: '0x8ab4a56721Ad8e68c6Ad86F9D9929782A78E39E5',
};

export const AragonFinance: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xb9e5cbb9ca5b0d659238807e84d0176930753d86',
  [CHAINS.Hoodi]: '0x254Ae22bEEba64127F0e59fe8593082F3cd13f6b',
};

export const CuratedV1NodeOperatorsRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5',
  [CHAINS.Hoodi]: '0x5cDbE1590c083b5A2A64427fAA63A7cfDB91FbB5',
};

export const AragonAgent: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c',
  [CHAINS.Hoodi]: '0x0534aA41907c9631fae990960bCC72d75fA7cfeD',
};

export const AragonACL: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x9895F0F17cc1d1891b6f18ee0b483B6f221b37Bb',
  [CHAINS.Hoodi]: '0x78780e70Eae33e2935814a327f7dB6c01136cc62',
};

export const VotingRepo: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x4Ee3118E3858E8D7164A634825BfE0F73d99C792',
  [CHAINS.Hoodi]: '0xc972Cdea5956482Ef35BF5852601dD458353cEbD',
};

export const LidoDAO: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xb8FFC3Cd6e7Cf5a098A1c92F48009765B24088Dc',
  [CHAINS.Hoodi]: '0xA48DF029Fd2e5FCECB3886c5c2F60e3625A1E87d',
};

export const EasyTrack: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xF0211b7660680B49De1A7E9f25C65660F0a13Fea',
  [CHAINS.Hoodi]: '0x284D91a7D47850d21A6DEaaC6E538AC7E5E6fc2a',
};

export const TokenRecovererForManagerContracts: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x1bdfFe0EBef3FEAdF2723D3330727D73f538959C',
};

export const LidoAppRepo: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xF5Dc67E54FC96F993CD06073f71ca732C1E654B1',
  [CHAINS.Hoodi]: '0xd3545AC0286A94970BacC41D3AF676b89606204F',
};

export const NodeOperatorsRegistryRepo: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x0D97E876ad14DB2b183CFeEB8aa1A5C788eB1831',
  [CHAINS.Hoodi]: '0x52eff83071275341ef0A5A2cE48ee818Cef44c39',
};

export const OracleRepo: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xF9339DE629973c60c4d2b76749c81E6F40960E3A',
  [CHAINS.Hoodi]: '0x6E0997D68C1930a76413DE7da666D8A531eF1f9b',
};

export const LegacyOracle: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x442af784A788A5bd6F42A01Ebe9F287a871243fb',
  [CHAINS.Hoodi]: '0x5B70b650B7E14136eb141b5Bf46a52f962885752',
};

export const CompositePostRebaseBeaconReceiver: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x55a7E1cbD678d9EbD50c7d69Dc75203B0dBdD431',
};

export const DepositSecurityModule: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x39BB5d491e98A44D1bfe8047A737a81E296a63E0',
  [CHAINS.Hoodi]: '0x8E63F0aF403ffd3Cbd5dB18b4ee632314ab49B51',
};

export const DepositSecurityModulePre203: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xffa96d84def2ea035c7ab153d8b991128e3d72fd',
};

export const WithdrawalVault: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xb9d7934878b5fb9610b3fe8a5e441e8fad7e293f',
  [CHAINS.Hoodi]: '0x4473dCDDbf77679A643BdB654dbd86D67F8d32f2',
};

export const ShapellaUpgradeTemplate: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xa818ff9ec93122bf9401ab4340c42de638cd600a',
};

export const StakingRouter: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xFdDf38947aFB03C621C71b06C9C70bce73f12999',
  [CHAINS.Hoodi]: '0xCc820558B39ee15C7C45B59390B503b83fb499A8',
};

export const LidoLocator: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xC1d0b3DE6792Bf6b4b37EccdcC24e45978Cfd2Eb',
  [CHAINS.Hoodi]: '0xe2EF9536DAAAEBFf5b1c130957AB3E80056b06D8',
};

export const OracleReportSanityChecker: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x147f8d3cf3004FAf9Bf94E88B54b6C06De507be9',
  [CHAINS.Hoodi]: '0xD0261b0032A00a7449ee7fbE14d3f98702996441',
};

export const OracleDaemonConfig: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xbf05A929c3D7885a6aeAd833a992dA6E5ac23b09',
  [CHAINS.Hoodi]: '0x2a833402e3F46fFC1ecAb3598c599147a78731a9',
};

export const HashConsensusAccountingOracle: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xD624B08C83bAECF0807Dd2c6880C3154a5F0B288',
  [CHAINS.Hoodi]: '0x32EC59a78abaca3f91527aeB2008925D5AaC1eFC',
};

export const HashConsensusValidatorsExitBus: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x7FaDB6358950c5fAA66Cb5EB8eE5147De3df355a',
  [CHAINS.Hoodi]: '0x30308CD8844fb2DB3ec4D056F1d475a802DCA07c',
};

export const TRPVestingEscrowFactory: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xDA1DF6442aFD2EC36aBEa91029794B9b2156ADD0',
};

export const AccountingOracle: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x852deD011285fe67063a08005c71a85690503Cee',
  [CHAINS.Hoodi]: '0xcb883B1bD0a41512b42D2dB267F2A2cd919FB216',
};

export const ValidatorsExitBusOracle: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e',
  [CHAINS.Hoodi]: '0x8664d394C2B3278F26A1B44B967aEf99707eeAB2',
};

export const MEVBoostRelayAllowedList: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xF95f069F9AD107938F6ba802a3da87892298610E',
  [CHAINS.Hoodi]: '0x279d3A456212a1294DaEd0faEE98675a52E8A4Bf',
};

export const ExecutionLayerRewardsVault: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x388C818CA8B9251b393131C08a736A67ccB19297',
  [CHAINS.Hoodi]: '0x9b108015fe433F173696Af3Aa0CF7CDb3E104258',
};

export const Burner: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xE76c52750019b80B43E36DF30bf4060EB73F573a',
  [CHAINS.Hoodi]: '0xb2c99cd38a2636a6281a849C8de938B3eF4A7C3D',
};

export const BurnerPre194: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xD15a672319Cf0352560eE76d9e89eAB0889046D3',
};

export const SimpleDVTNodeOperatorsRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433',
  [CHAINS.Hoodi]: '0x0B5236BECA68004DB89434462DfC3BB074d2c830',
};

export const SimpleDVTRepo: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x2325b0a607808dE42D918DB07F925FFcCfBb2968',
  [CHAINS.Hoodi]: '0x2b8B52A5e3485853aDccED669B1d0bbF31D40222',
};

// https://docs.snapshot.org/user-guides/delegation
export const Snapshot: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x469788fE6E9E9681C6ebF3bF78e7Fd26Fc015446',
  [CHAINS.Hoodi]: '0x2230be05E8083C11761AE9F98ee309118951b96d',
};

export const L1ERC20TokenBridge: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x76943C0D61395d8F2edF9060e1533529cAe05dE6',
};

// Address reference: https://docs.optimism.io/chain/addresses#ethereum-l1
export const OptimismL1CrossDomainMessengerProxy: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x25ace71c97B33Cc4729CF772ae268934F7ab5fA1',
};

export const CSAccounting: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da',
  [CHAINS.Hoodi]: '0xA54b90BA34C5f326BC1485054080994e38FB4C60',
};

export const CSFeeDistributor: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xD99CC66fEC647E68294C6477B40fC7E0F6F618D0',
  [CHAINS.Hoodi]: '0xaCd9820b0A2229a82dc1A0770307ce5522FF3582',
};

export const CSFeeOracle: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x4D4074628678Bd302921c20573EEa1ed38DdF7FB',
  [CHAINS.Hoodi]: '0xe7314f561B2e72f9543F1004e741bab6Fc51028B',
};

export const CSHashConsensus: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x71093efF8D8599b5fA340D665Ad60fA7C80688e4',
  [CHAINS.Hoodi]: '0x54f74a10e4397dDeF85C4854d9dfcA129D72C637',
};

export const CSModule: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F',
  [CHAINS.Hoodi]: '0x79CEf36D84743222f37765204Bec41E92a93E59d',
};

export const CSVerifier: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x8F54FaEEc3801c20Dc04ab8380E9dfd01f68c96F',
  [CHAINS.Hoodi]: '0xC96406b0eADdAC5708aFCa04DcCA67BAdC9642Fd',
};

export const CSVerifierPre209: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xfce7aB839e55de77730716D05b3553e45ab3A5Ba',
};

export const CSVerifierPre203: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xdC5FE1782B6943f318E05230d688713a560063DC',
};

export const SandboxNodeOperatorsRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x0000000000000000000000000000000000000000',
  [CHAINS.Hoodi]: '0x682E94d2630846a503BDeE8b6810DF71C9806891',
};

export const StETH: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84',
  [CHAINS.Hoodi]: {
    test: '0x7853038c89a91752de79094db32fede15b5c6a4b',
    actual: '0x3508A952176b3c15387C97BE809eaffB1982176a',
  },
};

export const WstETH: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x7f39C581F595B53c5cb19bD0b3f8dA6c935E2Ca0',
  [CHAINS.Hoodi]: {
    test: '0xccdc9c43eaa165edeb1fc0c98d781b9fe318582a',
    actual: '0x7E99eE3C66636DE415D2d7C880938F2f40f94De4',
  },
};

export const WithdrawalQueue: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1',
  [CHAINS.Hoodi]: {
    actual: '0xfe56573178f1bcdf53F01A6E9977670dcBBD9186',
    test: '0x7cc545e36c7571782922b075c2976e938a0cda05',
  },
};

export const AragonVoting: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x2e59A20f205bB85a89C53f1936454680651E618e',
  [CHAINS.Hoodi]: {
    actual: '0x49B3512c44891bef83F8967d075121Bd1b07a01B',
    test: '0x15379d72Ec5Ff5635F5148d6e0F4a4Dcf8756636',
  },
};

export const VoteLabels: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x8dB97fbb4d7468c264DA42F0544c53bACCBD0a42',
  [CHAINS.Hoodi]: {
    actual: '0x6CEECe915Ca2745c172dCF446FF36d8e7fD46C7C',
    test: '0x264aEc065Ce1598642bd93479E384D7Ce277Bb8c',
  },
};

export const DualGovernance: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xc1db28b3301331277e307fdcff8de28242a4486e',
  [CHAINS.Hoodi]: {
    test: '0x3Dec3C5Ef9C53234B55705DDC892b106A1C47bCa',
    actual: '0x9CAaCCc62c66d817CC59c44780D1b722359795bF',
  },
};

export const AdminExecutor: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x23E0B465633FF5178808F4A75186E2F2F9537021',
  [CHAINS.Hoodi]: '0x0eCc17597D292271836691358B22340b78F3035B',
};

export const EmergencyProtectedTimelock: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316',
  [CHAINS.Hoodi]: {
    test: '0xbcdD50FEAE9584308c12321b8A0f68Fe81EC04a8',
    actual: '0x0A5E22782C0Bd4AddF10D771f0bF0406B038282d',
  },
};

export const EmergencyExecutionCommittee: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xC7792b3F2B399bB0EdF53fECDceCeB97FBEB18AF',
  [CHAINS.Hoodi]: '0x8E1Ce8995E370222CbD825fFD7Dce2A5BfE1E631',
};

export const EmergencyActivationCommittee: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x8B7854488Fde088d686Ea672B6ba1A5242515f45',
  [CHAINS.Hoodi]: '0xA678c29cbFde2C74aF15C7724EE4b1527A50D45B',
};

export const EmergencyGovernance: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x553337946F2FAb8911774b20025fa776B76a7CcE',
  [CHAINS.Hoodi]: '0x69E8e916c4A19F42C13C802abDF2767E1fB4F059',
};

export const TiebreakerCoreCommittee: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xf65614d73952Be91ce0aE7Dd9cFf25Ba15bEE2f5',
  [CHAINS.Hoodi]: '0x9Ce4bA766C87cC87e507307163eA54C5003A3563',
};

// DG Tiebreaker Sub Committee
export const BuildersSubCommittee: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x3D3ba54D54bbFF40F2Dfa2A8e27bD4dE3dab2951',
  [CHAINS.Hoodi]: '0xEd27F0d08630685A0cEFb1040596Cb264cf79f14',
};

// DG Tiebreaker Sub Committee
export const NodeOperatorsSubCommittee: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xDBfa0B8A15a503f25224fcA5F84a3853230A715C',
  [CHAINS.Hoodi]: '0xE3e3c67997A4Db7d47ac7fa8ef81B677daBe5794',
};

// DG Tiebreaker Sub Committee
export const EthereumEcosystemSubCommittee: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xBF048f2111497B6Df5E062811f5fC422804D4baE',
  [CHAINS.Hoodi]: '0xF4F16CB3B9E7a076E55c508035f25E606913Cc9d',
};

export const EVMScriptExecutor: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977',
  [CHAINS.Hoodi]: '0x79a20FD0FA36453B2F45eAbab19bfef43575Ba9E',
};

export const DualGovernanceLaunchVerifier: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xd48c2fc419569537bb069bad2165dc0ceb160cec',
  [CHAINS.Hoodi]: '0x98FC7b149767302647D8e1dA1463F0051978826B',
};

export const DualGovernanceRolesValidator: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x31534e3aFE219B609da3715a00a1479D2A2d7981',
  [CHAINS.Hoodi]: '0x9CCe5BfAcDcf80DAd2287106b57197284DacaE3F',
};

export const DualGovernanceTimeConstraints: ChainAddressMap = {
  [CHAINS.Hoodi]: '0xB26Fd3b50280AbC55c572EE73071778A51088408',
  [CHAINS.Mainnet]: '0x2a30F5aC03187674553024296bed35Aa49749DDa',
};

export const VetoSignalingEscrow: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x165813A31446a98c84E20Dda8C101BB3C8228e1c',
  [CHAINS.Hoodi]: '0x781afe6C8D768CEaA9a97f2A75714e80AE0e83B9',
};

export const DualGovernanceResealManager: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x7914b5a1539b97Bd0bbd155757F25FD79A522d24',
  [CHAINS.Hoodi]: '0x05172CbCDb7307228F781436b327679e4DAE166B',
};

export const EVMScriptRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x853cc0D5917f49B57B8e9F89e491F5E18919093A',
};

export const AllowedTokensRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x4ac40c34f8992bb1e5e856a448792158022551ca',
  [CHAINS.Hoodi]: '0x40Db7E8047C487bD8359289272c717eA3C34D1D3',
};

export const ReserveFund: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x8B3f33234ABD88493c0Cd28De33D583B70beDe35',
};

export const RewardProgramRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x3129c041b372ee93a5a8756dc4ec6f154d85bc9a',
};

export const ReferralPartnersRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xfCaD241D9D2A2766979A2de208E8210eDf7b7D4F',
};

export const DAI: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
  [CHAINS.Hoodi]: '0x17fc691f6EF57D2CA719d30b8fe040123d4ee319',
};

export const AllowedRecipientRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xAa47c268e6b2D4ac7d7f7Ffb28A39484f5212c2A',
};

export const AllowedRecipientReferralDaiRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xa295C212B44a48D07746d70d32Aa6Ca9b09Fb846',
};

export const AllowedRecipientTrpLdoRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x231Ac69A1A37649C6B06a71Ab32DdD92158C80b8',
};

export const LegoLDORegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x97615f72c3428A393d65A84A3ea6BBD9ad6C0D74',
};

export const LegoStablesRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xb0FE4D300334461523D9d61AaD90D0494e1Abb43',
};

export const RccStablesRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xDc1A0C7849150f466F07d48b38eAA6cE99079f80',
};

export const PmlStablesRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xDFfCD3BF14796a62a804c1B16F877Cf7120379dB',
};

export const AtcStablesRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xe07305F43B11F230EaA951002F6a55a16419B707',
};

export const GasFunderETHRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xCf46c4c7f936dF6aE12091ADB9897E3F2363f16F',
};

export const StethRewardProgramRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x48c4929630099b217136b64089E8543dB0E5163a',
};

export const StethGasSupplyRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x49d1363016aA899bba09ae972a1BF200dDf8C55F',
};

export const RewardsShareProgramRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xdc7300622948a7AdaF339783F6991F9cdDD79776',
};

export const SandboxStablesAllowedRecipientRegistry: ChainAddressMap = {
  [CHAINS.Hoodi]: '0xdf53b1cd4CFE43b6CdA3640Be0e4f1a45126ec61',
};

export const RccStethAllowedRecipientsRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xAAC4FcE2c5d55D1152512fe5FAA94DB267EE4863',
};

export const PmlStethAllowedRecipientsRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x7b9B8d00f807663d46Fb07F87d61B79884BC335B',
};

export const AtcStethAllowedRecipientsRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xd3950eB3d7A9B0aBf8515922c0d35D13e85a2c91',
};

export const StonksStethAllowedRecipientsRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x1a7cFA9EFB4D5BfFDE87B0FaEb1fC65d653868C0',
};

export const StonksStablesAllowedRecipientsRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x3f0534CCcFb952470775C516DC2eff8396B8A368',
};

export const LOLStablecoinsAllowedRecipientsRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x8d8b35cA51e7808098afF4918C21Ce428c943F89',
};

export const LOLLDOAllowedRecipientsRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xf1e9c3bD021ED1419Dd3b37f9b6E49Eb662877Fe',
};

export const CSMVettedCommunityStakersGate: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xB314D4A76C457c93150d308787939063F4Cc67E0',
  [CHAINS.Hoodi]: '0x10a254E724fe2b7f305F76f3F116a3969c53845f',
};

export const AllianceOpsAllowedRecipientsRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x3b525f4c059f246ca4aa995d21087204f30c9e2f',
};

export const EcosystemOpsStablesAllowedRecipientsRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xDAdC4C36cD8F468A398C25d0D8aaf6A928B47Ab4',
};

export const EcosystemOpsStethAllowedRecipientsRegistry: ChainAddressMap = {};

export const LabsOpsStablesAllowedRecipientsRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x68267f3D310E9f0FF53a37c141c90B738E1133c2',
};

export const LabsOpsStethAllowedRecipientsRegistry: ChainAddressMap = {};

export const USDC: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
  [CHAINS.Hoodi]: '0x97bb030B93faF4684eAC76bA0bf3be5ec7140F36',
};

export const USDT: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
  [CHAINS.Hoodi]: '0x64f1904d1b419c6889BDf3238e31A138E258eA68',
};

export const SandboxAllowedRecipientsRegistry: ChainAddressMap = {
  [CHAINS.Hoodi]: '0x7E33f2192c2cEC339493B9193110BC0510d6CBD2',
};

export const VaultsAdapter: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x28F9Ac198C4E0FA6A9Ad2c2f97CB38F1A3120f27',
  [CHAINS.Hoodi]: '0x854CF0D7446Faa7AdDFE557cc8aa9FA9b7017910',
};

export const VaultHub: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x1d201BE093d847f6446530Efb0E8Fb426d176709',
  [CHAINS.Hoodi]: '0x4C9fFC325392090F789255b9948Ab1659b797964',
};

export const OperatorGrid: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xC69685E89Cefc327b43B7234AC646451B27c544d',
  [CHAINS.Hoodi]: '0x501e678182bB5dF3f733281521D3f3D1aDe69917',
};

export const PredepositGuarantee: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xf4bf42c6d6a0e38825785048124dbad6c9eaaac3',
  [CHAINS.Hoodi]: '0xa5F55f3402beA2B14AE15Dae1b6811457D43581d',
};

export const TriggerableWithdrawalsGateway: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xDC00116a0D3E064427dA2600449cfD2566B3037B',
  [CHAINS.Hoodi]: '0x6679090D92b08a2a686eF8614feECD8cDFE209db',
};

export const LidoV3Template: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x34E01ecFebd403370b0879C628f8A5319dDb8507',
};

export const DualGovernancePre191: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xcdF49b058D606AD34c5789FD8c3BF8B3E54bA2db',
  [CHAINS.Hoodi]: '0x4d12b9f6acab54ff6a3a776ba3b8724d9b77845f',
};

export const DualGovernanceUpgradeStateVerifier: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x487b764a2085ffd595D9141BAec0A766B7904786',
  [CHAINS.Hoodi]: '0x46862627C20b28AE79E25a0E06C5c66D07f8aa43',
};

export const OracleReportSanityCheckerPre194: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x6232397ebac4f5772e53285b26c47914e9461e75',
};

export const ZkSyncL1ERC20Bridge: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x41527b2d03844db6b0945f25702cb958b6d55989',
};

export const LazyOracle: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x5DB427080200c235F2Ae8Cd17A7be87921f7AD6c',
  [CHAINS.Hoodi]: '0xf41491c79c30e8f4862d3f4a5b790171adb8e04a',
};

export const CuratedMetaRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xA64b339eebD3dC3De848298B6a140955932901d8',
  [CHAINS.Hoodi]: '0x857289cCBFBc4C134Cc312022a104CD9b38d8AAE',
};

export const ConsolidationMigrator: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x9Dc70b5A4f4F5E4AF9058C983D560564F031f1D7',
  [CHAINS.Hoodi]: '0x747d357F5b6410B80Eb63406FaC5E2A91131B4f8',
};

export const CSEjector: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x610B517D380f287c239C93F8eF6FfBd567AA4bA5',
  [CHAINS.Hoodi]: '0xCAe028378d69D54dc8bF809e6C44CF751F997b80',
};

export const CSEjectorPre203: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xc72b58aa02E0e98cF8A4a0E9Dce75e763800802C',
};

export const CircuitBreaker: ChainAddressMap = {
  [CHAINS.Hoodi]: '0x44a5789dFeDa59cD176Ab5709ec2F4829dE4d555',
  [CHAINS.Mainnet]: '0x6019CB557978296BA3C08a7B73225C0975DFB2F7',
};

export const LidoLend: ChainAddressMap = {
  [CHAINS.Hoodi]: '0x78d3262E82A35d290507bCF9B4834735DdA6b854',
  [CHAINS.Mainnet]: '0x026a770badc7126c7252Ef8d407E5b9C56147491',
};

export const LidoLendOwner: ChainAddressMap = {
  [CHAINS.Hoodi]: '0x5B2BdE06288a5db7289C028Fd4C8C175B5E3985B',
  [CHAINS.Mainnet]: '0x85378a1073E8f338e11A97E090E47e2F0FdD3D5a',
};

export const LidoLendPreseeder: ChainAddressMap = {
  [CHAINS.Hoodi]: '0xBcbAD842Dbf0fBc47f062136E8FbA7932ab706C8',
  [CHAINS.Mainnet]: '0x3F107d1fbCA49F425321Cb27f6Ef5CbB94a72c41',
};

export const LidoLendCircuitBreaker: ChainAddressMap = {
  [CHAINS.Hoodi]: '0x3d7f98a7aDa46DB97C100f09746bf3A0Ff4BE192',
  [CHAINS.Mainnet]: '0xd0A81A130a303237d338A0b5835edcB011Ab3afd',
};

export const RiskStewardDashboard: ChainAddressMap = {
  [CHAINS.Hoodi]: '0xc249abf58AC31dDEB3C715d7B395119aeeF729d1',
  [CHAINS.Mainnet]: '0xC3C241bC213EF3ba16234A7c689999209cE515D7',
};

export const MorphoExitBook: ChainAddressMap = {
  [CHAINS.Hoodi]: '0xE626f019B04930fd0992A524FbE162695E99644D',
};

export const Erc4626ExitBook: ChainAddressMap = {
  [CHAINS.Hoodi]: '0xc0DB4417ee3F4510fa60eabFEfC0227e5a1CF127',
};

export const AdaptiveCurveIrm: ChainAddressMap = {
  [CHAINS.Hoodi]: '0x781f04920A82504B5AE13E02678dFc696eCca892',
  [CHAINS.Mainnet]: '0xf6f1565F4fD3d29E6bDAb86764A50BCde381422f',
};

export const IrmRouter: ChainAddressMap = {
  [CHAINS.Hoodi]: '0x88b624325385B3db69Db73A65DAdbaa15DE4406d',
  [CHAINS.Mainnet]: '0x81B7cC9523B30429110282d90db2fa90ff443d91',
};

export const SRUpgradeTemplate: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xd92b6303ba39297cb69a3a17a88b47586a6af14c',
};

export const CoreAccounting: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x23ed611be0e1a820978875c0122f92260804cddf',
  [CHAINS.Hoodi]: '0x9b5b78D1C9A3238bF24662067e34c57c83E8c354',
};

export const CSMParametersRegistry: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x9d28ad303c90df524ba960d7a2dac56dcc31e428',
};

export const CSMExitPenalties: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x06cd61045f958A209a0f8D746e103eCc625f4193',
};

export const CSMValidatorStrikes: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xaa328816027F2D32B9F56d190BC9Fa4A5C07637f',
};

export const CSCurveSetup: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x711985E069f4d702e0457C0dACAde3D3894Ce4E3',
};

export const CuratedModule: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1',
};

export const CuratedHashConsensus: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x902D64c93F6595339aA46105627a085591051aFb',
};

export const OracleRouter: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x79ef3a538200Fe4981D67E7e886bfb36D4Cb5a31',
};

export const TokenRateNotifier: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xbe05d12Fd10919F1881125006523452F6aFF791b',
  [CHAINS.Hoodi]: '0xe2d1307a8e0eb6996eE9eB6FB5949124F17EDf65',
};

export const CrossChainController: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x93559892D3C7F66DE4570132d68b69BD3c369A7C',
};

export const LidoCustomReceiver: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x6F357d53d6bE3238180316BA5F8f11467e164588',
};

export const BuybackExecutor: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x6c213ca5A10Cc26548C742229569B4AeD2A9C9B7',
};

export const BuybackAllocator: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xAA568141c051f2D1132b110f8391F18D48E8D889',
};

export const TopUpGateway: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374',
  [CHAINS.Hoodi]: '0x10DBEb3367876826d00D21718D1d893e0fbD2956',
};

export const ConsolidationGateway: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xD6f4F8877d5166f8E41213D9Bc4fA9de45e3c5ba',
  [CHAINS.Hoodi]: '0xC9991Bb865d025364BCbBd99f36e85889Fb68e69',
};

export const ConsolidationGatewayPre209: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x17be979344f2c2cC806229a532D92f8742C10462',
};

export const CSMPermissionlessGate: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xb8cd8F059Ad7a5dB8CAfDe34aAb007317F7156C8',
  [CHAINS.Hoodi]: '0xd7bD8D2A9888D1414c770B35ACF55890B15de26a',
};

export const CSMVettedDVTGate: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8',
  [CHAINS.Hoodi]: '0x887F8512F9998045f4b5993e6eaa6BCfE5F02A94',
};

export const CuratedAccounting: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6',
  [CHAINS.Hoodi]: '0x7f7356D29aCd915F1934220956c3305808ceB235',
};

export const CuratedFeeOracle: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x8EeFCdbD984c30E472BcbF545783D051CB5114e5',
  [CHAINS.Hoodi]: '0x5D2F27000C80f6f7A03015Fd49dB7FEba3fBfa83',
};

export const CuratedVerifier: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x3eBBbab64306dea773d430A2934edeb1B353b203',
  [CHAINS.Hoodi]: '0x209190Ebc2Be80367a15d05e626784Eb94d6A880',
};

export const CuratedVerifierPre209: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x8c9C8c8C91D6de09D256264B33E7C54794feb033',
};

export const CuratedVerifierPre207: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3',
};

export const CuratedEjector: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xe181A377A2d2BDE9A83f1474BC3DB7A412de091E',
  [CHAINS.Hoodi]: '0xfDbde2B3554B69C84e0f8d7daB68D390Ff0f4394',
};

export const LOLMultisig: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x87D93d9B2C672bf9c9642d853a8682546a5012B5',
};

export const ValidatorExitDelayVerifier: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xAd928b8753B35357907C092f21d27aCC0709045E',
  [CHAINS.Hoodi]: '0xa5F5A9360275390fF9728262a29384399f38d2f0',
};

export const ValidatorExitDelayVerifierPre209: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xbDb567672c867DB533119C2dcD4FB9d8b44EC82f',
};

export const VaultFactory: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x02Ca7772FF14a9F6c1a08aF385aA96bb1b34175A',
  [CHAINS.Hoodi]: '0x7Ba269a03eeD86f2f54CB04CA3b4b7626636Df4E',
};

export const DualGovernanceResealCommittee: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xFFe21561251c49AdccFad065C94Fb4931dF49081',
  [CHAINS.Hoodi]: '0x83BCE68B4e8b7071b2a664a26e6D3Bc17eEe3102',
};

export const DualGovernanceConfigProvider: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xa1692Af6FDfdD1030E4E9c4Bc429986FA64CB5EF',
  [CHAINS.Hoodi]: '0x2b685e6fB288bBb7A82533BAfb679FfDF6E5bb33',
};

// CSM 0x02: the second Community Staking Module instance, for 0x02 withdrawal credentials
export const CSM2Module: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x792Cd25e4aE3578375031FB55e048E163A804F7B',
  [CHAINS.Hoodi]: '0xbb7dd81FAC80f3Effa10eA8b973c15AE65a4CAf9',
};

export const CSM2Accounting: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x3696dDd942A9e156F5D4728505D1b9a32dCef900',
  [CHAINS.Hoodi]: '0x04A0294bF3306532309D7DD776D4A7eF502313e0',
};

export const CSM2FeeOracle: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x0fB5EC09Cc975d8E1aF43063e51882798814f311',
  [CHAINS.Hoodi]: '0x9B8bBA11bbE1a351CC8dD1CFCa6719FF7274A208',
};

export const CSM2HashConsensus: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210',
  [CHAINS.Hoodi]: '0x41142D077860906B0A7Debb270f1B8e7d1c8BF34',
};

export const CSM2Verifier: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x2C76710BF900286623e4FcA9eAE6cA585Bd4CF54',
  [CHAINS.Hoodi]: '0xFdE0FD9aDa4E898D3b34Dd4EA3433b75f0B6dd30',
};

export const CSM2VerifierPre209: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x69b4C32a43565e768794D41b4A265F86dE61b861',
};

export const CSM2Ejector: ChainAddressMap = {
  [CHAINS.Mainnet]: '0x2EE500885870b020e84E86a09A5d26D1EEec3E5E',
  [CHAINS.Hoodi]: '0xf8a71C08DBe7D2efaD76D3951a3065B8cE20e4f0',
};

export const CSMCommittee: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xC52fC3081123073078698F1EAc2f1Dc7Bd71880f',
  [CHAINS.Hoodi]: '0x4AF43Ee34a6fcD1fEcA1e1F832124C763561dA53',
};

export const ConsolidationBus: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xd907ce33b4be423823d1cffe80bd147e8b8554c8',
};

export const RewardsShareWrapgateFactory: ChainAddressMap = {
  [CHAINS.Mainnet]: '0xDDBA0243f1e46283A67EAAa50f08672e739D363B',
  [CHAINS.Hoodi]: '0x8F85aE8708d82603E3876e52A5bCdf8A2e4257eA',
};
