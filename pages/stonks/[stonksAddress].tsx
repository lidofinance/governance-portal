import { GetStaticPaths, GetStaticProps } from 'next';
import { isAddress } from 'viem';
import { STONKS_MAP } from '@stonks/addresses';
import { StonksPlaceOrderForm } from '@stonks/place-order-form';
import { ErrorBox } from '@stonks/styles';
import { useLidoSDK } from 'providers/lido-sdk';
import { Layout } from 'shared/components';
import { Text } from 'shared/components/text';
import { useParsedQuery } from 'shared/hooks/use-parsed-query';
import { getDefaultStaticProps } from 'utils-api/get-default-static-props';

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: [],
    fallback: 'blocking',
  };
};

export const getStaticProps: GetStaticProps = getDefaultStaticProps(
  async ({ params }) => {
    const stonksAddress = params?.stonksAddress;
    if (
      typeof stonksAddress !== 'string' ||
      !isAddress(stonksAddress, { strict: false })
    ) {
      return {
        notFound: true,
      };
    }

    return {
      props: {},
    };
  },
);

export default function StonksDetailsPage() {
  const { chainId } = useLidoSDK();
  const [stonksAddress] = useParsedQuery('stonksAddress');

  const stonksMetadata = STONKS_MAP[chainId]?.find(
    (s) => s.address.toLowerCase() === stonksAddress?.toLowerCase(),
  );

  const pairLabel = stonksMetadata
    ? `${stonksMetadata.tokenFrom.symbol} -> ${stonksMetadata.tokenTo.symbol} `
    : '';

  return (
    <Layout
      title={pairLabel}
      subtitle="Place Stonks order"
      containerSize="tight"
    >
      {stonksMetadata ? (
        <StonksPlaceOrderForm stonksMetadata={stonksMetadata} />
      ) : (
        <ErrorBox>
          <Text>Invalid address</Text>
        </ErrorBox>
      )}
    </Layout>
  );
}
