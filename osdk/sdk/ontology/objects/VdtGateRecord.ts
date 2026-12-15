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

export namespace VdtGateRecord {
  export type PropertyKeys =
    | 'claimId'
    | 'createdAt'
    | 'egressPermitted'
    | 'evaluationTimestamp'
    | 'executionMode'
    | 'gatePassed'
    | 'governanceStatus'
    | 'rejectionReason'
    | 'trustScore'
    | 'updatedAt'
    | 'validationDigest'
    | 'vdtRecordId';

  export interface Links {
    readonly claims: $SingleLinkAccessor<DeliveryClaim>;
  }

  export interface Props {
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
     *   display name: 'EvaluationTimestamp'
     */
    readonly evaluationTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GatePassed'
     */
    readonly gatePassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RejectionReason'
     */
    readonly rejectionReason: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrustScore'
     */
    readonly trustScore: $PropType['double'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VdtRecordId'
     */
    readonly vdtRecordId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<VdtGateRecord, VdtGateRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VdtGateRecord.Props = keyof VdtGateRecord.Props,
  > = $Osdk.Instance<VdtGateRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VdtGateRecord.Props = keyof VdtGateRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VdtGateRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VdtGateRecord';
  primaryKeyApiName: 'vdtRecordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VdtGateRecord.ObjectSet;
    props: VdtGateRecord.Props;
    linksType: VdtGateRecord.Links;
    strictProps: VdtGateRecord.StrictProps;
    requiredProps: 'vdtRecordId';
    apiName: 'VdtGateRecord';
    description: 'A record from the VDT (Verification Data Trust) gate added in hakobi.vdt, providing an additional trust layer for claims.';
    displayName: 'VDT Gate Record';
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
    primaryKeyApiName: 'vdtRecordId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EvaluationTimestamp'
       */
      evaluationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GatePassed'
       */
      gatePassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RejectionReason'
       */
      rejectionReason: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrustScore'
       */
      trustScore: $PropertyDef<'double', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VdtRecordId'
       */
      vdtRecordId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.VdtGateRecord';
    status: 'ACTIVE';
    titleProperty: 'vdtRecordId';
    type: 'object';
    visibility: undefined;
  };
}

export const VdtGateRecord = {
  type: 'object',
  apiName: 'VdtGateRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'vdtRecordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VdtGateRecord',
  },
} satisfies VdtGateRecord & { internalDoNotUseMetadata: { rid: string } } as VdtGateRecord;
