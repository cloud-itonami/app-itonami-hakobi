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

export namespace MeasurementSource {
  export type PropertyKeys =
    | 'claimId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSelfReport'
    | 'lastCalibratedAt'
    | 'sourceId'
    | 'sourceType'
    | 'trustLevel'
    | 'updatedAt'
    | 'validationDigest';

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
     *   display name: 'IsSelfReport'
     */
    readonly isSelfReport: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastCalibratedAt'
     */
    readonly lastCalibratedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceId'
     */
    readonly sourceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SourceType'
     */
    readonly sourceType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrustLevel'
     */
    readonly trustLevel: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MeasurementSource, MeasurementSource.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MeasurementSource.Props = keyof MeasurementSource.Props,
  > = $Osdk.Instance<MeasurementSource, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MeasurementSource.Props = keyof MeasurementSource.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MeasurementSource extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MeasurementSource';
  primaryKeyApiName: 'sourceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MeasurementSource.ObjectSet;
    props: MeasurementSource.Props;
    linksType: MeasurementSource.Links;
    strictProps: MeasurementSource.StrictProps;
    requiredProps: 'sourceId';
    apiName: 'MeasurementSource';
    description: 'A trusted measurement source used to validate delivery claims, with self-report sources having lower trust.';
    displayName: 'Measurement Source';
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
    primaryKeyApiName: 'sourceId';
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
       *   display name: 'IsSelfReport'
       */
      isSelfReport: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastCalibratedAt'
       */
      lastCalibratedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceId'
       */
      sourceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceType'
       */
      sourceType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrustLevel'
       */
      trustLevel: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.MeasurementSource';
    status: 'ACTIVE';
    titleProperty: 'sourceId';
    type: 'object';
    visibility: undefined;
  };
}

export const MeasurementSource = {
  type: 'object',
  apiName: 'MeasurementSource',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'sourceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MeasurementSource',
  },
} satisfies MeasurementSource & { internalDoNotUseMetadata: { rid: string } } as MeasurementSource;
