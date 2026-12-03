import { useMemo } from 'react';
import { concat, keccak256 } from 'viem';
import { executeTreasuryRoleTransactionsAbi } from 'abi/generated';
import { AddressPopInline } from 'shared/components/address-pop-inline';
import { ScriptBody } from 'shared/components/evm-script-parsed';
import { useDecodedCalls } from 'shared/hooks';
import { pluralize } from 'utils/pluralize';
import { FACTORY_CONTRACTS } from '@easy-track/factories-metadata';
import { useTreasuryModifiers } from '@easy-track/hooks/use-treasury-modifiers';
import { MotionDescriptionProps } from '../types';

export const ExecuteTreasuryRoleTransactions = ({
  callData,
}: MotionDescriptionProps<typeof executeTreasuryRoleTransactionsAbi>) => {
  const writes = callData[2];

  const { data: modifiers } = useTreasuryModifiers(
    FACTORY_CONTRACTS.ExecuteTreasuryRoleTransactions,
  );
  const modifierTitles = useMemo(
    () =>
      new Map(
        modifiers?.map(({ address, title }) => [address.toLowerCase(), title]),
      ),
    [modifiers],
  );

  const { calls, callsKey } = useMemo(
    () => ({
      calls: writes.map((write) => ({ target: write.to, payload: write.data })),
      // Hashing each calldata gives items a fixed size, so writes cannot shift into each other
      callsKey: keccak256(
        concat(
          writes.map((write) => concat([write.to, keccak256(write.data)])),
        ),
      ),
    }),
    [writes],
  );

  const decodedCalls = useDecodedCalls(
    calls,
    `execute-treasury-role-transactions-${callsKey}`,
  );

  return (
    <>
      Execute {pluralize(writes.length, 'transaction')} through treasury Roles
      modifiers:
      <ul>
        {writes.map((write, index) => {
          const decodedCall = decodedCalls[index];
          const modifierTitle = modifierTitles.get(
            write.modifier_.toLowerCase(),
          );
          const policyTargetTitle = modifierTitles.get(write.to.toLowerCase());

          return (
            <li key={index}>
              {policyTargetTitle && (
                <>
                  <b>Policy change</b> of the <b>{policyTargetTitle}</b>{' '}
                  modifier:{' '}
                </>
              )}
              via {modifierTitle && <b>{modifierTitle}</b>} modifier{' '}
              <AddressPopInline address={write.modifier_} /> with role{' '}
              <code>{write.role}</code>
              {decodedCall && decodedCall.functionName !== 'unknown' ? (
                <ScriptBody calls={[decodedCall]} />
              ) : (
                <>
                  {' '}
                  call <AddressPopInline address={write.to} /> with calldata{' '}
                  <code>{write.data}</code>
                </>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
};
