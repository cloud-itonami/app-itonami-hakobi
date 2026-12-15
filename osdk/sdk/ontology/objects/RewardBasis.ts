import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DeliveryClaim } from './DeliveryClaim.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace RewardBasis {
  export type PropertyKeys =
    | 'additionalityScore'
    | 'basisTimestamp'
    | 'claimId'
    | 'createdAt'
    | 'egressPermitted'
    | 'eligibleBytes'
    | 'executionMode'
    | 'governanceStatus'
    | 'leakageRatio'
    | 'rewardAmount'
    | 'rewardBasisId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly claims: $SingleLinkAccessor<DeliveryClaim>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdditionalityScore'
     */
    readonly additionalityScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BasisTimestamp'
     */
    readonly basisTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClaimId'
     */
    readonly claimId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EligibleBytes'
     */
    readonly eligibleBytes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LeakageRatio'
     */
    readonly leakageRatio: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RewardAmount'
     */
    readonly rewardAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RewardBasisId'
     */
    readonly rewardBasisId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RewardBasis, RewardBasis.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RewardBasis.Props = keyof RewardBasis.Props,
  > = $Osdk.Instance<RewardBasis, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RewardBasis.Props = keyof RewardBasis.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RewardBasis extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RewardBasis';
  primaryKeyApiName: 'rewardBasisId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RewardBasis.ObjectSet;
    props: RewardBasis.Props;
    linksType: RewardBasis.Links;
    strictProps: RewardBasis.StrictProps;
    requiredProps: 'rewardBasisId';
    apiName: 'RewardBasis';
    description: 'The verified delivery record that forms the basis for reward allocation, only created when all gates pass.';
    displayName: 'Reward Basis';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      claims: $ObjectMetadata.Link<DeliveryClaim, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'rewardBasisId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdditionalityScore'
       */
      additionalityScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BasisTimestamp'
       */
      basisTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClaimId'
       */
      claimId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EligibleBytes'
       */
      eligibleBytes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LeakageRatio'
       */
      leakageRatio: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RewardAmount'
       */
      rewardAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RewardBasisId'
       */
      rewardBasisId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RewardBasis';
    status: 'ACTIVE';
    titleProperty: 'rewardBasisId';
    type: 'object';
    visibility: undefined;
  };
}

export const RewardBasis = {
  type: 'object',
  apiName: 'RewardBasis',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'rewardBasisId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RewardBasis',
  },
} satisfies RewardBasis & { internalDoNotUseMetadata: { rid: string } } as RewardBasis;
