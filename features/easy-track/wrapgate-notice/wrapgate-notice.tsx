import { isAddress } from 'viem';
import { AddressPopInline } from 'shared/components/address-pop-inline';
import { useWrapgateRecipients } from '../hooks/use-wrapgate-recipients';
import { MotionInfoBox } from '../start-motion/parts/style';

type Props = {
  address: string | undefined;
  tokenLabel: string;
  testId: string;
  isInline?: boolean;
};

export const WrapgateNotice = ({
  address,
  tokenLabel,
  testId,
  isInline,
}: Props) => {
  const addresses = address && isAddress(address) ? [address] : [];
  const isSteth = tokenLabel === 'stETH';
  const { data: wrapgateRecipients, isError } = useWrapgateRecipients(
    addresses,
    isSteth,
  );
  const wrapgateRecipient = wrapgateRecipients?.[addresses[0]];
  const Container = isInline ? 'div' : MotionInfoBox;

  if (!isSteth) {
    return null;
  }

  if (wrapgateRecipient) {
    return (
      <Container data-testid={`wrapgateRecipient-${testId}`}>
        Wrapgate: final wstETH recipient is{' '}
        <AddressPopInline address={wrapgateRecipient} />
      </Container>
    );
  }

  if (isError) {
    return (
      <Container data-testid={`wrapgateCheckFailed-${testId}`}>
        Wrapgate check failed
      </Container>
    );
  }

  return null;
};
