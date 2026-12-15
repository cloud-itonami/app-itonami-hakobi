import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { VerificationGate } from './VerificationGate.js';
import type { DemandEndpoint } from './DemandEndpoint.js';
import type { RewardBasis } from './RewardBasis.js';
import type { MeasurementSource } from './MeasurementSource.js';
import type { VdtGateRecord } from './VdtGateRecord.js';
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

export namespace DeliveryClaim {
  export type PropertyKeys =
    | 'bytesDelivered'
    | 'claimId'
    | 'claimStatus'
    | 'claimTimestamp'
    | 'createdAt'
    | 'egressPermitted'
    | 'endpointAddress'
    | 'executionMode'
    | 'governanceStatus'
    | 'segmentNonce'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly measurementSources: MeasurementSource.ObjectSet;
    readonly rewardBases: RewardBasis.ObjectSet;
    readonly targetEndpoints: DemandEndpoint.ObjectSet;
    readonly vdtGateRecords: VdtGateRecord.ObjectSet;
    readonly verificationGates: VerificationGate.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BytesDelivered'
     */
    readonly bytesDelivered: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClaimId'
     */
    readonly claimId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ClaimStatus'
     */
    readonly claimStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClaimTimestamp'
     */
    readonly claimTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'EndpointAddress'
     */
    readonly endpointAddress: $PropType['string'] | undefined;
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
     *   display name: 'SegmentNonce'
     */
    readonly segmentNonce: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DeliveryClaim, DeliveryClaim.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeliveryClaim.Props = keyof DeliveryClaim.Props,
  > = $Osdk.Instance<DeliveryClaim, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeliveryClaim.Props = keyof DeliveryClaim.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DeliveryClaim extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DeliveryClaim';
  primaryKeyApiName: 'claimId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DeliveryClaim.ObjectSet;
    props: DeliveryClaim.Props;
    linksType: DeliveryClaim.Links;
    strictProps: DeliveryClaim.StrictProps;
    requiredProps: 'claimId';
    apiName: 'DeliveryClaim';
    description: 'A claim that data was delivered to a demand endpoint, subject to five verification gates before reward eligibility.';
    displayName: 'Delivery Claim';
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
      measurementSources: $ObjectMetadata.Link<MeasurementSource, true>;
      rewardBases: $ObjectMetadata.Link<RewardBasis, true>;
      targetEndpoints: $ObjectMetadata.Link<DemandEndpoint, true>;
      vdtGateRecords: $ObjectMetadata.Link<VdtGateRecord, true>;
      verificationGates: $ObjectMetadata.Link<VerificationGate, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'claimId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BytesDelivered'
       */
      bytesDelivered: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClaimId'
       */
      claimId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClaimStatus'
       */
      claimStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClaimTimestamp'
       */
      claimTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'EndpointAddress'
       */
      endpointAddress: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'SegmentNonce'
       */
      segmentNonce: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.DeliveryClaim';
    status: 'ACTIVE';
    titleProperty: 'claimId';
    type: 'object';
    visibility: undefined;
  };
}

export const DeliveryClaim = {
  type: 'object',
  apiName: 'DeliveryClaim',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'claimId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DeliveryClaim',
  },
} satisfies DeliveryClaim & { internalDoNotUseMetadata: { rid: string } } as DeliveryClaim;
