import { wrapRequest as wrapNextRequest } from '@lidofinance/next-api-wrapper';
import { NextApiRequest, NextApiResponse } from 'next';
import { isAddress } from 'viem';

import {
  HttpMethod,
  httpMethodGuard,
  rateLimit,
  responseTimeMetric,
  defaultErrorHandler,
} from 'utils-api';
import { API_ROUTES } from 'constants/api';
import Metrics from 'utils-api/metrics';
import { standardFetcherExternal } from 'utils-api/fetch-external';
import { API } from 'types';
import { CHAINS } from '@lidofinance/lido-ethereum-sdk';
import { COW_API_URL } from 'shared/external-urls';
import { setTestnetOrder } from 'utils-api/testnet-mock-store';

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10kb',
    },
  },
};

const ALLOWED_KIND = 'sell';
const ALLOWED_SIGNING_SCHEME = 'eip1271';
const ALLOWED_TOKEN_BALANCE = 'erc20';

const handler: API = async (req: NextApiRequest, res: NextApiResponse) => {
  const {
    from,
    sellToken,
    buyToken,
    receiver,
    sellAmount,
    buyAmount,
    validTo,
    appData,
    feeAmount,
    kind,
    partiallyFillable,
    signingScheme,
    sellTokenBalance,
    buyTokenBalance,
    signature,
    chainId,
  } = req.body;

  const parsedChainId = parseInt(chainId);

  if (isNaN(parsedChainId)) {
    res.status(400).json({ message: 'Invalid chainId' });
    return;
  }

  if (
    !isAddress(from) ||
    !isAddress(sellToken) ||
    !isAddress(buyToken) ||
    !isAddress(receiver)
  ) {
    res.status(400).json({ message: 'Invalid address in payload' });
    return;
  }

  if (kind !== ALLOWED_KIND || signingScheme !== ALLOWED_SIGNING_SCHEME) {
    res.status(400).json({ message: 'Invalid order parameters' });
    return;
  }

  if (
    sellTokenBalance !== ALLOWED_TOKEN_BALANCE ||
    buyTokenBalance !== ALLOWED_TOKEN_BALANCE
  ) {
    res.status(400).json({ message: 'Invalid token balance type' });
    return;
  }

  if (
    typeof validTo !== 'number' ||
    typeof sellAmount !== 'string' ||
    typeof buyAmount !== 'string'
  ) {
    res.status(400).json({ message: 'Invalid amount or validTo' });
    return;
  }

  // There is no CoW API instance for Hoodi testnet, store mock and return UID
  if (parsedChainId !== CHAINS.Mainnet) {
    const mockUid = `mock-order-${from.toLowerCase()}-${Date.now()}`;
    setTestnetOrder(from, {
      creationDate: new Date().toISOString(),
      uid: mockUid,
      executedSellAmount: '0',
      executedBuyAmount: '0',
      status: 'open',
    });
    res.status(201).json(mockUid);
    return;
  }

  const uid = await standardFetcherExternal<string>(
    `${COW_API_URL}/v1/orders`,
    {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        sellToken,
        buyToken,
        receiver,
        sellAmount,
        buyAmount,
        validTo,
        appData,
        feeAmount,
        kind,
        partiallyFillable,
        signingScheme,
        sellTokenBalance,
        buyTokenBalance,
        signature,
      }),
      signal: AbortSignal.timeout(10_000),
    },
  );

  res.status(201).json(uid);
};

export default wrapNextRequest([
  httpMethodGuard([HttpMethod.POST]),
  rateLimit,
  responseTimeMetric(Metrics.request.apiTimings, API_ROUTES.COW_PLACE_ORDER),
  defaultErrorHandler,
])(handler);
