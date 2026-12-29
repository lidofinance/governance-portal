import { useMemo } from 'react';

import {
  useRecipientMapAll,
  useAllowedRecipients,
  useTokenByTopUpType,
  type AllowedRecipient,
} from '../../hooks/use-registry-with-limits';

import { formatEther } from 'viem';

import { MotionDescriptionProps } from '../types';
import { MotionTypeDisplayNames } from '../../utils/get-motion-type-display-name';
import { addAllowedRecipientAbi } from 'abi/generated/AddAllowedRecipient';
import { topUpAllowedRecipientsAbi } from 'abi/generated/TopUpAllowedRecipients';
import { removeAllowedRecipientAbi } from 'abi/generated/RemoveAllowedRecipient';
import { AddressPopInline } from 'shared/components/address-pop-inline';
import { WrapgateNotice } from '../../wrapgate-notice';

export const AllowedRecipientAdd = ({
  callData,
  motionType,
  motionId,
}: MotionDescriptionProps<typeof addAllowedRecipientAbi>) => {
  const token = useTokenByTopUpType({ registryType: motionType });
  const name = MotionTypeDisplayNames[motionType];

  return (
    <div>
      {name} <b>&#34;{callData[1]}&#34;</b> with address{' '}
      <AddressPopInline address={callData[0]} />
      <WrapgateNotice
        address={callData[0]}
        tokenLabel={token.label}
        testId={`${motionId}`}
        isInline
      />
    </div>
  );
};

export const AllowedRecipientTopUp = ({
  callData,
  motionType,
}: MotionDescriptionProps<typeof topUpAllowedRecipientsAbi>) => {
  const token = useTokenByTopUpType({ registryType: motionType });
  const { data: allowedRecipientMap } = useRecipientMapAll({
    registryType: motionType,
  });

  const recipients = useMemo(() => {
    if (!allowedRecipientMap) return null;
    return callData[0].map((address) => allowedRecipientMap[address]);
  }, [callData, allowedRecipientMap]);

  const name = MotionTypeDisplayNames[motionType];

  return (
    <div>
      {name}:
      {callData[0].map((address, i) => (
        <div key={i}>
          <b>{recipients?.[i]}</b> <AddressPopInline address={address} /> with{' '}
          {Number(formatEther(callData[1][i])).toLocaleString('en-EN')}{' '}
          {token.label}
        </div>
      ))}
    </div>
  );
};

export const AllowedRecipientRemove = ({
  callData,
  motionType,
  motionId,
}: MotionDescriptionProps<typeof removeAllowedRecipientAbi>) => {
  const token = useTokenByTopUpType({ registryType: motionType });
  const { data: allowedRecipients } = useAllowedRecipients({
    registryType: motionType,
  });

  const program = useMemo(() => {
    if (!allowedRecipients) return null;
    return allowedRecipients.find(
      (p: AllowedRecipient) => p.address === callData,
    );
  }, [callData, allowedRecipients]);

  const name = MotionTypeDisplayNames[motionType];

  return (
    <div>
      {name} <b>{program?.title}</b> with address{' '}
      <AddressPopInline address={callData} />
      <WrapgateNotice
        address={callData}
        tokenLabel={token.label}
        testId={`${motionId}`}
        isInline
      />
    </div>
  );
};
