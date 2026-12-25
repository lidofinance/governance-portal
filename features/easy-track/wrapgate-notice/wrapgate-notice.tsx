import { Address, isAddress } from 'viem';
import { AddressPopInline } from 'shared/components/address-pop-inline';
import { useWrapgateRecipients } from '../hooks/use-wrapgate-recipients';
import { MotionInfoBox } from '../start-motion/parts/style';

type Props = {
  address: string | undefined;
  batchAddresses?: readonly Address[];
  tokenLabel: string;
  testId: string;
  isInline?: boolean;
};

export const WrapgateNotice = ({
  address,
  batchAddresses,
  tokenLabel,
  testId,
  isInline,
}: Props) => {
  const validAddress = address && isAddress(address) ? address : undefined;
  const addresses = batchAddresses ?? (validAddress ? [validAddress] : []);
  const isSteth = tokenLabel === 'stETH';
  const { data: wrapgateRecipients, isError } = useWrapgateRecipients(
    addresses,
    isSteth,
  );
  const wrapgateRecipient = validAddress && wrapgateRecipients?.[validAddress];

  if (!isSteth) {
    return null;
  }

  if (wrapgateRecipient) {
    const recipientTestId = `wrapgateRecipient-${testId}`;
    const recipient = <AddressPopInline address={wrapgateRecipient} />;
    return isInline ? (
      <span data-testid={recipientTestId}>
        {' '}
        (Wrapgate, wraps to wstETH for {recipient})
      </span>
    ) : (
      <MotionInfoBox data-testid={recipientTestId}>
        Wrapgate: wraps stETH to wstETH for {recipient}
      </MotionInfoBox>
    );
  }

  if (isError) {
    const failedTestId = `wrapgateCheckFailed-${testId}`;
    return isInline ? (
      <span data-testid={failedTestId}> (Wrapgate check failed)</span>
    ) : (
      <MotionInfoBox data-testid={failedTestId}>
        Wrapgate check failed
      </MotionInfoBox>
    );
  }

  return null;
};
