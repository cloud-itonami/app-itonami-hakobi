import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeRewardBasis {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    additionalityScore: {
      displayName: 'AdditionalityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    basisTimestamp: {
      displayName: 'BasisTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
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
    eligibleBytes: {
      displayName: 'EligibleBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    leakageRatio: {
      displayName: 'LeakageRatio';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    rewardAmount: {
      displayName: 'RewardAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    rewardBasisId: {
      displayName: 'RewardBasisId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Creates a reward basis record only when all five verification gates have passed and VDT gate is satisfied.
   */
  export interface Params {
    readonly additionalityScore: ActionParam.PrimitiveType<'double'>;

    readonly basisTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly claimId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eligibleBytes: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly leakageRatio: ActionParam.PrimitiveType<'double'>;

    readonly rewardAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly rewardBasisId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a reward basis record only when all five verification gates have passed and VDT gate is satisfied.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeRewardBasis.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeRewardBasis.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a reward basis record only when all five verification gates have passed and VDT gate is satisfied.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} additionalityScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [basisTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [claimId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} eligibleBytes
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} leakageRatio
 * @param {ActionParam.PrimitiveType<"double">} [rewardAmount]
 * @param {ActionParam.PrimitiveType<"string">} rewardBasisId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeRewardBasis extends ActionDefinition<finalizeRewardBasis.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeRewardBasis';
    description: 'Creates a reward basis record only when all five verification gates have passed and VDT gate is satisfied.';
    displayName: 'Finalize Reward Basis';
    modifiedEntities: {
      RewardBasis: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeRewardBasis.ParamsDefinition;
    rid: 'ri.action.finalize-reward-basis';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-reward-basis';

    signatures: finalizeRewardBasis.Signatures;
  };
  apiName: 'finalizeRewardBasis';
  type: 'action';
  unsanitizedApiName: 'finalize-reward-basis';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeRewardBasis: finalizeRewardBasis = {
  apiName: 'finalizeRewardBasis',
  type: 'action',
  unsanitizedApiName: 'finalize-reward-basis',
  osdkMetadata: $osdkMetadata,
};
