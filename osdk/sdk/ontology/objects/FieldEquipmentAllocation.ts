import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EnvironmentalMonitoringStation } from './EnvironmentalMonitoringStation.js';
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

export namespace FieldEquipmentAllocation {
  export type PropertyKeys =
    | 'allocationDate'
    | 'createdAt'
    | 'deploymentSite'
    | 'egressPermitted'
    | 'entityId'
    | 'equipmentType'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCalibrated'
    | 'quantity'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly deployedAllocations: EnvironmentalMonitoringStation.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AllocationDate'
     */
    readonly allocationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeploymentSite'
     */
    readonly deploymentSite: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EquipmentType'
     */
    readonly equipmentType: $PropType['string'] | undefined;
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
     *   display name: 'IsCalibrated'
     */
    readonly isCalibrated: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Quantity'
     */
    readonly quantity: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FieldEquipmentAllocation, FieldEquipmentAllocation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FieldEquipmentAllocation.Props = keyof FieldEquipmentAllocation.Props,
  > = $Osdk.Instance<FieldEquipmentAllocation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FieldEquipmentAllocation.Props = keyof FieldEquipmentAllocation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FieldEquipmentAllocation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FieldEquipmentAllocation';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FieldEquipmentAllocation.ObjectSet;
    props: FieldEquipmentAllocation.Props;
    linksType: FieldEquipmentAllocation.Links;
    strictProps: FieldEquipmentAllocation.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FieldEquipmentAllocation';
    description: 'A record tracking the allocation and deployment of environmental monitoring equipment to field stations or assessment sites.';
    displayName: 'Field Equipment Allocation';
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
      deployedAllocations: $ObjectMetadata.Link<EnvironmentalMonitoringStation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AllocationDate'
       */
      allocationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeploymentSite'
       */
      deploymentSite: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EquipmentType'
       */
      equipmentType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsCalibrated'
       */
      isCalibrated: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Quantity'
       */
      quantity: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.FieldEquipmentAllocation';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FieldEquipmentAllocation = {
  type: 'object',
  apiName: 'FieldEquipmentAllocation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FieldEquipmentAllocation',
  },
} satisfies FieldEquipmentAllocation & { internalDoNotUseMetadata: { rid: string } } as FieldEquipmentAllocation;
