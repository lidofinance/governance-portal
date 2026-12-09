import { useCallback } from 'react';

import Link from 'next/link';
import {
  VoteDashboardCard,
  VoteTitle,
  VoteDescriptionWrap,
  VoteMetadataText,
  VoteSummary,
  VoteQuorum,
  VetoSupportWrap,
} from './style';
import { useVoteTitle } from '@vote/hooks/use-vote-title';
import { useVoteLabel, VoteLabel } from 'shared/votes/hooks/use-vote-labels';
import { EventExecuteVote, Vote, VoteStatus } from 'shared/votes/types';
import { getVoteDetailsFormatted } from '@vote/utils/get-vote-details-formatted';
import { useVotePassedCallback } from '@vote/hooks/use-vote-passed-callback';
import { votePage } from 'constants/urls';
import { VoteDescription } from '../vote-description';
import { VoteQuorumPanel } from '../vote-quorum-panel';
import { VoteVetoSupport } from '../vote-veto-support';
import { VoteMetaBar } from '../vote-meta-bar';
import { EventStartVote } from 'shared/votes/utils/get-event-start-vote';
import { useVoteDualGovernanceStatus } from '@vote/hooks/use-vote-dual-governance-status';
import { ProposalStatus } from 'shared/types';
import { REGEX_LIDO_VOTE_CID } from 'utils/regex-cid';

const METADATA_PREVIEW_LENGTH = 600;

type Props = {
  vote: Vote;
  startEvent: EventStartVote | null;
  voteTime: number;
  objectionPhaseTime: number;
  isEndDateKnown: boolean;
  onPass: () => void;
  executeEvent: EventExecuteVote | null;
  description: string | null;
  returnQuery: string;
};

export const DashboardVote = ({
  vote,
  startEvent,
  voteTime,
  objectionPhaseTime,
  isEndDateKnown,
  onPass,
  executeEvent,
  description,
  returnQuery,
}: Props) => {
  const { startDate } = getVoteDetailsFormatted(vote);

  const { data: voteDualGovernanceStatus, isLoading: isDgProposalLoading } =
    useVoteDualGovernanceStatus({
      voteId: vote.id,
      eventExecuteVote: executeEvent,
      isEventExecuteLoading: false,
    });

  const isDualGovernancePhase =
    !!voteDualGovernanceStatus &&
    (voteDualGovernanceStatus.proposalStatus === ProposalStatus.Submitted ||
      voteDualGovernanceStatus.proposalStatus === ProposalStatus.Scheduled);

  const handlePass = useCallback(() => {
    // TODO:
    // Immediate revalidation glitches sometimes:
    // It appears accidentally when we fetch data that was changed immediately after the change. It returns it's old version from chain.
    // Small timeout is a fix for this glitch.
    // That's why there is timeout
    setTimeout(() => onPass(), 1200);
  }, [onPass]);

  useVotePassedCallback({
    startDate,
    voteTime,
    onPass: handlePass,
  });

  useVotePassedCallback({
    startDate,
    voteTime: voteTime && objectionPhaseTime && voteTime - objectionPhaseTime,
    onPass: handlePass,
  });

  const isEnded =
    vote.state.status === VoteStatus.Rejected ||
    vote.state.status === VoteStatus.Executed;

  const { title, body } = useVoteTitle({
    description,
    metadata: startEvent?.args.metadata,
    isActive: !isEnded,
  });

  const label = useVoteLabel(vote.id);
  const isVerified = label === VoteLabel.Verified;

  const hasDescription = body !== null || !description?.trim();

  const metadataText = (startEvent?.args.metadata ?? '')
    .replace(REGEX_LIDO_VOTE_CID, '')
    .trim()
    .slice(0, METADATA_PREVIEW_LENGTH);

  return (
    <Link
      passHref
      href={{
        pathname: votePage(vote.id),
        query: returnQuery.trim() ? { q: returnQuery.trim() } : undefined,
      }}
    >
      <VoteDashboardCard data-testid={`voteCardPreview-${vote.id}`}>
        <VoteSummary>
          <VoteMetaBar
            voteId={vote.id}
            status={vote.state.status}
            isQuorumReached={vote.state.isQuorumReached}
            voteTime={voteTime}
            objectionPhaseTime={objectionPhaseTime}
            isEndDateKnown={isEndDateKnown}
            startDate={startDate}
            isEnded={isEnded}
            dualGovernancePhase={isDualGovernancePhase}
            isDgProposalLoading={isDgProposalLoading}
            label={label}
          />
          {title && <VoteTitle>{title}</VoteTitle>}
          {isVerified && hasDescription && (
            <VoteDescriptionWrap data-testid="voteDescription">
              <VoteDescription
                metadata={startEvent?.args.metadata}
                description={description}
                isActive={!isEnded}
                hideLeadingHeading
              />
            </VoteDescriptionWrap>
          )}
          {!isVerified && metadataText && (
            <VoteDescriptionWrap data-testid="voteDescription">
              <VoteMetadataText>{metadataText}</VoteMetadataText>
            </VoteDescriptionWrap>
          )}
        </VoteSummary>
        <VoteQuorum>
          <VoteQuorumPanel vote={vote} />
          {isDualGovernancePhase && (
            <VetoSupportWrap>
              <VoteVetoSupport />
            </VetoSupportWrap>
          )}
        </VoteQuorum>
      </VoteDashboardCard>
    </Link>
  );
};
