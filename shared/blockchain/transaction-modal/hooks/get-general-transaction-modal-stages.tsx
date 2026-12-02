import {
  ErrorMessage,
  getErrorMessage,
  TxSentDataUnavailableError,
} from 'utils';
import type { TransactionModalTransitStage } from './use-transaction-modal-stage';
import { TxStageFail, TxStageSuccessMultisig } from '../tx-stages-basic';

export const getGeneralTransactionModalStages = (
  transitStage: TransactionModalTransitStage,
) => ({
  successMultisig: () =>
    transitStage(<TxStageSuccessMultisig />, {
      isClosableOnLedger: true,
    }),
  failed: (error: unknown, onRetry?: () => void) => {
    const failedText = getErrorMessage(error);
    return transitStage(
      <TxStageFail
        failedText={failedText}
        onRetry={
          error instanceof TxSentDataUnavailableError ||
          failedText === ErrorMessage.DENIED_SIG
            ? undefined
            : onRetry
        }
      />,
      {
        isClosableOnLedger: true,
      },
    );
  },
});
