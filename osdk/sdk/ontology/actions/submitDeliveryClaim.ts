import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitDeliveryClaim {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bytesDelivered: {
      displayName: 'BytesDelivered';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    claimId: {
      displayName: 'ClaimId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    claimStatus: {
      displayName: 'ClaimStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    claimTimestamp: {
      displayName: 'ClaimTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    segmentNonce: {
      displayName: 'SegmentNonce';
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
   * Submit a new delivery claim with segment nonce, bytes delivered, and initial claim status set to pending.
   */
  export interface Params {
    readonly bytesDelivered: ActionParam.PrimitiveType<'integer'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly claimId: ActionParam.PrimitiveType<'string'>;

    readonly claimStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly claimTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly segmentNonce: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a new delivery claim with segment nonce, bytes delivered, and initial claim status set to pending.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitDeliveryClaim.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitDeliveryClaim.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a new delivery claim with segment nonce, bytes delivered, and initial claim status set to pending.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} bytesDelivered
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} claimId
 * @param {ActionParam.PrimitiveType<"string">} [claimStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [claimTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} segmentNonce
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitDeliveryClaim extends ActionDefinition<submitDeliveryClaim.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitDeliveryClaim';
    description: 'Submit a new delivery claim with segment nonce, bytes delivered, and initial claim status set to pending.';
    displayName: 'Submit Delivery Claim';
    modifiedEntities: {
      DeliveryClaim: {
        created: true;
        modified: false;
      };
    };
    parameters: submitDeliveryClaim.ParamsDefinition;
    rid: 'ri.action.submit-delivery-claim';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-delivery-claim';

    signatures: submitDeliveryClaim.Signatures;
  };
  apiName: 'submitDeliveryClaim';
  type: 'action';
  unsanitizedApiName: 'submit-delivery-claim';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitDeliveryClaim: submitDeliveryClaim = {
  apiName: 'submitDeliveryClaim',
  type: 'action',
  unsanitizedApiName: 'submit-delivery-claim',
  osdkMetadata: $osdkMetadata,
};
