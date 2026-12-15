import styled from 'styled-components';
import { Block, InlineLoader } from '@lidofinance/lido-ui';
import { Text } from 'shared/components/text';
import { devicesHeaderMedia } from 'styles/global';
import { Badge } from 'shared/components/badge';

export const ProposalListItemWrapper = styled(Block)`
  font-size: 26px;
  border: 1px solid var(--border-color-fog);
  display: flex;
  cursor: pointer;
  padding: 30px;
  height: 100%;
  max-width: 100%;
  overflow: hidden;
  box-sizing: border-box;
  @media ${devicesHeaderMedia.tablet} {
    flex-direction: column;
  }
`;

export const SummarySection = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding-right: 20px;
  padding-top: 12px;
  @media ${devicesHeaderMedia.tablet} {
    padding: 20px 0;
  }
`;

export const ProposalDescription = styled.div`
  margin-left: auto;
  padding-left: 20px;
  word-wrap: break-word;
  width: 50%;
  flex-shrink: 0;
  border-left: 1px solid #0000001a;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
  min-width: 0;
  max-height: 200px;

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 24px;
    background: linear-gradient(
      to bottom,
      rgba(255, 255, 255, 0),
      rgba(255, 255, 255, 1)
    );
    pointer-events: none;
  }

  @media ${devicesHeaderMedia.tablet} {
    width: 100%;
    border-left: none;
    border-top: 1px solid #0000001a;
    padding: 20px 0 0;
    max-height: none;

    &::after {
      display: none;
    }
  }
`;

export const DescriptionText = styled(Text)`
  color: var(--primary-color-black-72);
  margin-bottom: 12px;
  font-size: 15px;
  flex-shrink: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const DescriptionContent = styled.div`
  width: 100%;
  min-width: 0;
  flex-shrink: 0;
  overflow: hidden;
  word-wrap: break-word;
  overflow-wrap: anywhere;
`;

export const MarkdownWrap = styled.div`
  hyphens: auto;
  overflow-wrap: anywhere;
  word-break: break-word;
  font-size: 15px;
  flex-shrink: 0;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 8;
  -webkit-box-orient: vertical;
  text-overflow: ellipsis;
  width: 100%;
  min-width: 0;
  line-height: 1.6;

  & p {
    white-space: pre-wrap;
  }
  & h1,
  & h2,
  & h3,
  & h4,
  & h5,
  & h6 {
    margin: 0 0 8px;
    font-weight: 600;
    line-height: 1.25;
  }
  & h1 {
    font-size: 18px;
  }
  & h2 {
    font-size: 16px;
  }
  & h3 {
    font-size: 15px;
  }
  & h4,
  & h5,
  & h6 {
    font-size: 13px;
  }
  & > ol > li {
    line-height: 1.5;
  }
  & img {
    max-width: 100%;
  }
  & ol {
    padding-left: 20px;
  }
  & blockquote {
    padding: 0 1em;
    border-left: 0.25em solid var(--lido-color-border);
    //background-color: var(--lido-color-border);
    color: var(--lido-color-textSecondary);
  }
  & table {
    display: block;
    width: 100%;
    max-width: 100%;
    overflow: auto;
    border-spacing: 0;
    border-collapse: collapse;
    overflow-wrap: normal;
    word-break: normal;
  }
  & table tr {
    border-top: 1px solid var(--lido-color-border);
  }
  & table tr:nth-child(2n) {
    background-color: var(--lido-color-backgroundSecondary);
  }
  & table th,
  & table td {
    padding: 6px 13px;
    border: 1px solid var(--lido-color-border);
  }
  & pre {
    overflow: auto;
  }
  & pre > code {
    display: block;
    overflow: auto;
    font-size: 85%;
    line-height: 1.45;
    color: var(--lido-color-text);
    background-color: var(--lido-color-backgroundSecondary);
    border-radius: 6px;
    padding: 8px;
  }

  code {
    overflow: auto;
    font-size: 85%;
    line-height: 1.45;
    color: var(--lido-color-text);
    background-color: var(--lido-color-backgroundSecondary);
    border-radius: 6px;
    padding: 2px 4px;
  }
`;

export const ProposalsListWrapper = styled.section`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-top: ${({ theme }) => theme.spaceMap.xl}px;
  width: 100%;

  @media ${devicesHeaderMedia.tablet} {
    grid-template-columns: 1fr;
  }
`;

export const VotesErrorWrapper = styled.div`
  margin-top: ${({ theme }) => theme.spaceMap.xl}px;

  & > * {
    margin-bottom: 0;
  }
`;

export const VoteStatusWrapper = styled.div`
  align-self: flex-start;
`;

export const UnverifiedBadge = styled(Badge)`
  && {
    margin-bottom: 8px;
    padding: 6px 20px 6px 14px;
    font-size: 15px;
    line-height: 27px;
  }
`;

export const ProposalSearchItemWrapper = styled.div`
  margin-top: 24px;
`;

export const InlineLoaderStyled = styled(InlineLoader)`
  margin-top: 24px;
  width: 100%;
  height: 200px;
  border-radius: 20px;
`;

export const ShowMoreWrapper = styled.div`
  text-align: center;
  margin-top: 20px;

  button {
    cursor: pointer;
    span {
      font-weight: 400;
    }
  }
`;

export const TimelockWrapper = styled.div`
  margin-top: 12px;
`;

export const StatusBadgeWrapper = styled.div`
  justify-self: flex-start;
  align-self: flex-start;
`;

export const UnknownContract = styled.span`
  font-size: 15px;
  margin-top: 12px;
  border-radius: 8px;
  line-height: 1;
  color: var(--accent-color-berry);
  align-self: flex-start;
  display: flex;
  align-items: center;
  gap: 8px;
`;
