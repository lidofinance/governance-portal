import { Script } from 'shared/components/evm-script-parsed';
import { Hex } from 'viem';
import { decodeEvmScript } from 'shared/blockchain/utils/decode-evm-script';
import { useMemo } from 'react';
import { useDecodedCalls } from 'shared/hooks';
import { useVoteLabel, VoteLabel } from 'shared/votes/hooks/use-vote-labels';
import { AragonVoting } from 'shared/blockchain/contracts';
import { useContractAddress } from 'shared/blockchain/hooks/use-contract-address';

type Props = {
  voteId: number;
  script: Hex;
  metadata: string;
};
export const VoteScript = ({ voteId, script, metadata }: Props) => {
  const isVerified = useVoteLabel(voteId) === VoteLabel.Verified;
  const votingAddress = useContractAddress(AragonVoting);
  const calls = useMemo(() => decodeEvmScript(script), [script]);
  const decodedCalls = useDecodedCalls(
    isVerified ? calls : [],
    `vote-${votingAddress}-${voteId}`,
  );

  return (
    <Script
      rawScript={script}
      decodedCalls={decodedCalls}
      metadata={metadata}
      tabVariant="voting"
    />
  );
};
