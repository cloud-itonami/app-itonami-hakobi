import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace calibrateMeasurementSource {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    claimId: {
      displayName: 'ClaimId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSelfReport: {
      displayName: 'IsSelfReport';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastCalibratedAt: {
      displayName: 'LastCalibratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceId: {
      displayName: 'SourceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceType: {
      displayName: 'SourceType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    trustLevel: {
      displayName: 'TrustLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Updates the trust level and calibration timestamp for a measurement source, flagging self-report sources.
   */
  export interface Params {
    readonly claimId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSelfReport: ActionParam.PrimitiveType<'boolean'>;

    readonly lastCalibratedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceId: ActionParam.PrimitiveType<'string'>;

    readonly sourceType: ActionParam.PrimitiveType<'string'>;

    readonly trustLevel: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the trust level and calibration timestamp for a measurement source, flagging self-report sources.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: calibrateMeasurementSource.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<calibrateMeasurementSource.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the trust level and calibration timestamp for a measurement source, flagging self-report sources.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [claimId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isSelfReport
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCalibratedAt]
 * @param {ActionParam.PrimitiveType<"string">} sourceId
 * @param {ActionParam.PrimitiveType<"string">} sourceType
 * @param {ActionParam.PrimitiveType<"double">} trustLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface calibrateMeasurementSource extends ActionDefinition<calibrateMeasurementSource.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'calibrateMeasurementSource';
    description: 'Updates the trust level and calibration timestamp for a measurement source, flagging self-report sources.';
    displayName: 'Calibrate Measurement Source';
    modifiedEntities: {
      MeasurementSource: {
        created: true;
        modified: false;
      };
    };
    parameters: calibrateMeasurementSource.ParamsDefinition;
    rid: 'ri.action.calibrate-measurement-source';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'calibrate-measurement-source';

    signatures: calibrateMeasurementSource.Signatures;
  };
  apiName: 'calibrateMeasurementSource';
  type: 'action';
  unsanitizedApiName: 'calibrate-measurement-source';
  osdkMetadata: typeof $osdkMetadata;
}

export const calibrateMeasurementSource: calibrateMeasurementSource = {
  apiName: 'calibrateMeasurementSource',
  type: 'action',
  unsanitizedApiName: 'calibrate-measurement-source',
  osdkMetadata: $osdkMetadata,
};
