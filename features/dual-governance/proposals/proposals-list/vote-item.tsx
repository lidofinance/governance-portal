import { VoteStatusBadge } from '@dg/proposals/shared-components/vote-status-badge';

import {
  ProposalListItemWrapper,
  SummarySection,
  ProposalDescription,
  VoteStatusWrapper,
  UnverifiedBadge,
  MarkdownWrap,
  DescriptionText,
  DescriptionContent,
  UnknownContract,
} from './style';
import { ProposalName } from '@dg/proposals/shared-components/proposal-name/proposal-name';
import { VoteData } from 'shared/votes/types';
import { useDecodedScript } from 'shared/hooks';
import { useLidoSDK } from 'providers/lido-sdk';
import { REGEX_LIDO_VOTE_CID } from 'utils/regex-cid';
import { fetcherIPFS, VOTE_DESCRIPTION_MAX_BYTES } from 'utils/fetcher-ipfs';
import { useQuery } from '@tanstack/react-query';
import { VoteMarkdown } from 'shared/components/vote-markdown';
import { WarningIconTransparent } from 'shared/components/icons';
import { getContractName } from 'utils/get-contract-name';
import { useVoteLabel, VoteLabel } from 'shared/votes/hooks/use-vote-labels';
import { WarningBadgeIcon } from 'shared/components/badge';

type Props = {
  script: string;
  description?: string;
  state: VoteData['state'];
  startDate: bigint;
  yea: bigint;
  nay: bigint;
} & Pick<VoteData, 'proposalId' | 'voteTime' | 'objectionPhaseTime'>;

const trimStart = (string = '') => `${string}`.replace(/^\s+/, '');

export const VoteItem = ({
  proposalId,
  description,
  state,
  voteTime,
  objectionPhaseTime,
  startDate,
  yea,
  nay,
  script,
}: Props) => {
  const { chainId } = useLidoSDK();

  const label = useVoteLabel(proposalId);
  const isVerified = label === VoteLabel.Verified;

  const cid = description?.match(REGEX_LIDO_VOTE_CID)?.[1] || null;

  const { data = '', isLoading: isIPFSLoading } = useQuery({
    queryKey: [cid],
    queryFn: async () =>
      await fetcherIPFS(cid || '', VOTE_DESCRIPTION_MAX_BYTES),
    enabled: !!cid && isVerified,
  });

  // useQuery returns cached data even when disabled, and other components
  // share the [cid] key. Ignore it for non-verified votes.
  const trimmedData = isVerified ? trimStart(data) : '';

  const metadataText = (description ?? '')
    .replace(REGEX_LIDO_VOTE_CID, '')
    .trim();
  const descriptionLines = metadataText ? metadataText.split('\n') : [];

  const { decoded } = useDecodedScript(isVerified ? script : '');

  const isUnknownContractCalled =
    !!decoded &&
    decoded.calls.some(
      (call) => getContractName(chainId, call.address) === null,
    );

  return (
    <ProposalListItemWrapper>
      <SummarySection>
        <ProposalName isAragon id={proposalId} chainId={chainId} />
        <VoteStatusWrapper>
          {label === VoteLabel.None && (
            <UnverifiedBadge
              variant="lightYellow"
              leftIcon={<WarningBadgeIcon />}
              data-testid="voteUnverified"
            >
              Unverified
            </UnverifiedBadge>
          )}
          <VoteStatusBadge
            state={state}
            voteTime={voteTime}
            objectionPhaseTime={objectionPhaseTime}
            startDate={startDate}
            yea={yea}
            nay={nay}
          />
        </VoteStatusWrapper>
      </SummarySection>

      <ProposalDescription data-testid="voteDescription">
        {trimmedData && cid && !isIPFSLoading && (
          <MarkdownWrap>
            <VoteMarkdown>{trimmedData}</VoteMarkdown>
          </MarkdownWrap>
        )}
        {descriptionLines.length > 0 && !trimmedData && !isIPFSLoading && (
          <DescriptionContent>
            {descriptionLines.slice(0, 10).map((line, index) => (
              <DescriptionText key={index}>{line}</DescriptionText>
            ))}
          </DescriptionContent>
        )}
        {isUnknownContractCalled && (
          <UnknownContract>
            <WarningIconTransparent />
            <span>Unknown Contract Called</span>
          </UnknownContract>
        )}
      </ProposalDescription>
    </ProposalListItemWrapper>
  );
};
