import {
  DecodeFunctionResultReturnType,
  Abi,
  ContractFunctionName,
} from 'viem';
import { REGISTRY_WITH_LIMITS_BY_MOTION_TYPE } from '../hooks/use-registry-with-limits';
import {
  CuratedV1NodeOperatorsRegistry,
  SandboxNodeOperatorsRegistry,
  SimpleDVTNodeOperatorsRegistry,
} from 'shared/blockchain/contracts';
import { MOTION_TYPE_ABI_MAP } from '@easy-track/hooks/use-decode-evm-script-call-data';

export type NestProps<T> =
  T extends Promise<infer U>
    ? NestProps<U>
    : T extends (...args: any[]) => infer R
      ? NestProps<R>
      : T extends object
        ? { [K in keyof T]: NestProps<T[K]> }
        : T;

export const NODE_OPERATORS_REGISTRY_MAP = {
  curated: CuratedV1NodeOperatorsRegistry,
  sdvt: SimpleDVTNodeOperatorsRegistry,
  sandbox: SandboxNodeOperatorsRegistry,
} as const;

export type NodeOperatorsRegistryType =
  keyof typeof NODE_OPERATORS_REGISTRY_MAP;

/**
 * Helper type to extract decoded EVM script call data from an ABI
 * @example
 * type CallData = DecodeCallData<typeof myAbi>;
 */
export type DecodeCallData<T extends Abi> = DecodeFunctionResultReturnType<
  T,
  Extract<ContractFunctionName<T>, 'decodeEVMScriptCallData'>
>;

/**
 * Standard props for motion card description components
 * @example
 * const MyComponent = ({ callData }: MotionDescriptionProps<typeof myAbi>) => {...}
 */
export type MotionDescriptionProps<T extends Abi> = {
  motionType: {
    [K in keyof typeof MOTION_TYPE_ABI_MAP]: (typeof MOTION_TYPE_ABI_MAP)[K] extends T
      ? K
      : never;
  }[keyof typeof MOTION_TYPE_ABI_MAP];
  callData: DecodeCallData<T>;
  isOnChain: boolean | undefined;
  motionId: bigint;
};

/**
 * Props for motion card descriptions with registry type
 * @example
 * const MyComponent = ({ callData, registryType }: MotionDescriptionWithRegistryProps<typeof myAbi>) => {...}
 */
export type MotionDescriptionWithRegistryProps<T extends Abi> = {
  callData: DecodeCallData<T>;
  registryType: keyof typeof REGISTRY_WITH_LIMITS_BY_MOTION_TYPE;
  isOnChain?: boolean;
};

/**
 * Type alias for registry keys
 */
export type RegistryType = keyof typeof REGISTRY_WITH_LIMITS_BY_MOTION_TYPE;
