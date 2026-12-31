import { Fragment, useEffect } from 'react';
import { useFieldArray, useFormContext } from 'react-hook-form';
import { useQuery } from '@tanstack/react-query';
import { Button, ButtonIcon, Option, Plus } from '@lidofinance/lido-ui';
import { Address, encodeAbiParameters, Hex, parseAbiParameters } from 'viem';
import { PageLoader } from 'shared/components/page-loader';
import { Text } from 'shared/components/text';
import { useLidoSDK } from 'providers/lido-sdk';
import { useReadContract } from 'shared/blockchain/hooks/use-read-contract';
import { InputHookForm } from 'shared/hook-form/input-hook-form';
import { SelectHookForm } from 'shared/hook-form/select-hook-form';
import { TextareaHookForm } from 'shared/hook-form/textarea-hook-form';
import { validateAddress } from 'utils/validate-address';
import { validateBytes32 } from 'utils/validate-bytes32';
import { useIsTrustedCaller } from '@easy-track/hooks/use-is-trusted-caller';
import { useTreasuryModifiers } from '@easy-track/hooks/use-treasury-modifiers';
import { MotionType } from '../../../motion-types';
import {
  createMotionFormPart,
  PopulateTxArgs,
} from '../create-motion-form-part';
import {
  ErrorBox,
  Fieldset,
  FieldsHeader,
  FieldsHeaderDesc,
  FieldsWrapper,
  MessageBox,
  RemoveItemButton,
} from '../style';
import { MAX_WRITES, Preset, PRESETS } from './constants';
import { PresetButtons, PresetsWrap } from './style';

type Write = {
  modifier: string;
  role: string;
  to: string;
  data: string;
};

type FormData = {
  motionCounter: string;
  motionPolicyVersion: string;
  writes: Write[];
};

const emptyWrite = (): Write => ({ modifier: '', role: '', to: '', data: '' });

export const formParts = createMotionFormPart({
  motionType: MotionType.ExecuteTreasuryRoleTransactions,
  populateTx: async ({
    evmScriptFactory,
    formData,
    contract,
  }: PopulateTxArgs<FormData>) => {
    const encodedCallData = encodeAbiParameters(
      parseAbiParameters(
        'uint256, uint256, (address, bytes32, address, bytes)[]',
      ),
      [
        BigInt(formData.motionCounter),
        BigInt(formData.motionPolicyVersion),
        formData.writes.map(
          (write) =>
            [
              write.modifier as Address,
              write.role as Hex,
              write.to as Address,
              write.data as Hex,
            ] as const,
        ),
      ],
    );

    return await contract.write({
      address: contract.address,
      functionName: 'createMotion',
      args: [evmScriptFactory, encodedCallData],
    });
  },
  getDefaultFormData: (): FormData => ({
    motionCounter: '',
    motionPolicyVersion: '',
    writes: [emptyWrite()],
  }),
  Component: ({ fieldNames, submitAction, factory }) => {
    const { chainId } = useLidoSDK();
    const { setValue } = useFormContext();
    const fieldsArr = useFieldArray({ name: fieldNames.writes });

    const factoryContract = useReadContract(factory);

    const { isTrustedCallerConnected, isTrustedCallerLoading } =
      useIsTrustedCaller(factory);

    const {
      data: modifiers,
      isLoading: isModifiersLoading,
      error: modifiersError,
    } = useTreasuryModifiers(factory);

    const {
      data: factoryData,
      isLoading: isFactoryDataLoading,
      error: factoryDataError,
    } = useQuery({
      queryKey: [
        'execute-treasury-role-transactions-factory-data',
        chainId,
        factoryContract.address,
      ],
      enabled: !!factoryContract.address,
      queryFn: async () => {
        const [counter, policyVersion] = await Promise.all([
          factoryContract.readContract('counter'),
          factoryContract.readContract('policyVersion'),
        ]);

        if (counter === null || policyVersion === null) {
          throw new Error('Failed to read treasury roles factory data');
        }

        return { counter, policyVersion };
      },
    });

    useEffect(() => {
      if (!factoryData) {
        return;
      }
      setValue(fieldNames.motionCounter, factoryData.counter.toString());
      setValue(
        fieldNames.motionPolicyVersion,
        factoryData.policyVersion.toString(),
      );
    }, [factoryData, fieldNames, setValue]);

    if (isFactoryDataLoading || isModifiersLoading || isTrustedCallerLoading) {
      return <PageLoader />;
    }

    const loadError = factoryDataError ?? modifiersError;

    if (loadError || !factoryData || !modifiers) {
      return (
        <ErrorBox>
          {loadError instanceof Error
            ? loadError.message
            : 'Failed to load ExecuteTreasuryRoleTransactions factory data'}
        </ErrorBox>
      );
    }

    if (!isTrustedCallerConnected) {
      return <MessageBox>You should be connected as trusted caller</MessageBox>;
    }

    const presets = PRESETS[chainId];

    const applyPreset = (preset: Preset) =>
      fieldsArr.replace(
        preset.writes.map((write) => ({
          ...write,
          modifier:
            modifiers.find(({ key }) => key === write.modifier)?.address ?? '',
        })),
      );

    return (
      <>
        {!!presets?.length && (
          <PresetsWrap>
            <Text size={14}>Presets</Text>
            <PresetButtons>
              {presets.map((preset) => (
                <Button
                  key={preset.label}
                  variant="outlined"
                  size="xs"
                  type="button"
                  onClick={() => applyPreset(preset)}
                >
                  {preset.label}
                </Button>
              ))}
            </PresetButtons>
          </PresetsWrap>
        )}

        {fieldsArr.fields.map((item, fieldIndex) => {
          const fieldName = `${fieldNames.writes}.${fieldIndex}`;

          return (
            <Fragment key={item.id}>
              <FieldsWrapper>
                <FieldsHeader>
                  <FieldsHeaderDesc>
                    Transaction #{fieldIndex + 1}
                  </FieldsHeaderDesc>
                  {fieldsArr.fields.length > 1 && (
                    <RemoveItemButton
                      onClick={() => fieldsArr.remove(fieldIndex)}
                    >
                      Remove transaction {fieldIndex + 1}
                    </RemoveItemButton>
                  )}
                </FieldsHeader>

                <Fieldset>
                  <SelectHookForm
                    label="Roles modifier"
                    fieldName={`${fieldName}.modifier`}
                    rules={{ required: 'Field is required' }}
                  >
                    {modifiers.map(({ title, address }) => (
                      <Option key={address} value={address}>
                        {title}
                      </Option>
                    ))}
                  </SelectHookForm>
                </Fieldset>

                <Fieldset>
                  <InputHookForm
                    label="Role key (bytes32)"
                    fieldName={`${fieldName}.role`}
                    rules={{
                      required: 'Field is required',
                      validate: (value) => validateBytes32(value) ?? true,
                    }}
                  />
                </Fieldset>

                <Fieldset>
                  <InputHookForm
                    label="Target address"
                    fieldName={`${fieldName}.to`}
                    rules={{
                      required: 'Field is required',
                      validate: (value) => validateAddress(value) ?? true,
                    }}
                  />
                </Fieldset>

                <Fieldset>
                  <TextareaHookForm
                    label="Calldata"
                    fieldName={`${fieldName}.data`}
                    rules={{
                      required: 'Field is required',
                      validate: (value: string) =>
                        /^0x([0-9a-fA-F]{2})+$/.test(value) ||
                        'Calldata must be a non-empty hex string',
                    }}
                  />
                </Fieldset>
              </FieldsWrapper>
            </Fragment>
          );
        })}

        {fieldsArr.fields.length < MAX_WRITES && (
          <Fieldset>
            <ButtonIcon
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => fieldsArr.append(emptyWrite())}
              icon={<Plus />}
              color="secondary"
            >
              One more transaction
            </ButtonIcon>
          </Fieldset>
        )}

        {submitAction}
      </>
    );
  },
});
