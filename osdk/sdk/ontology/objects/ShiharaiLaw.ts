import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ShiharaiJurisdiction } from './ShiharaiJurisdiction.js';
import type { ShiharaiVerdict } from './ShiharaiVerdict.js';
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

export namespace ShiharaiLaw {
  export type PropertyKeys =
    | 'constraintType'
    | 'createdAt'
    | 'egressPermitted'
    | 'enactedAt'
    | 'executionMode'
    | 'governanceStatus'
    | 'jurisdictionId'
    | 'lawId'
    | 'lawName'
    | 'severity'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly jurisdiction: $SingleLinkAccessor<ShiharaiJurisdiction>;
    readonly verdicts: ShiharaiVerdict.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConstraintType'
     */
    readonly constraintType: $PropType['string'] | undefined;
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
     *   display name: 'EnactedAt'
     */
    readonly enactedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'JurisdictionId'
     */
    readonly jurisdictionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LawId'
     */
    readonly lawId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LawName'
     */
    readonly lawName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Severity'
     */
    readonly severity: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ShiharaiLaw, ShiharaiLaw.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShiharaiLaw.Props = keyof ShiharaiLaw.Props,
  > = $Osdk.Instance<ShiharaiLaw, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShiharaiLaw.Props = keyof ShiharaiLaw.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ShiharaiLaw extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ShiharaiLaw';
  primaryKeyApiName: 'lawId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ShiharaiLaw.ObjectSet;
    props: ShiharaiLaw.Props;
    linksType: ShiharaiLaw.Links;
    strictProps: ShiharaiLaw.StrictProps;
    requiredProps: 'lawId';
    apiName: 'ShiharaiLaw';
    description: 'A legal rule or statute that the governor enforces during verdict evaluation.';
    displayName: 'Law';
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
      jurisdiction: $ObjectMetadata.Link<ShiharaiJurisdiction, false>;
      verdicts: $ObjectMetadata.Link<ShiharaiVerdict, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'lawId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConstraintType'
       */
      constraintType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EnactedAt'
       */
      enactedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'JurisdictionId'
       */
      jurisdictionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LawId'
       */
      lawId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LawName'
       */
      lawName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Severity'
       */
      severity: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.ShiharaiLaw';
    status: 'ACTIVE';
    titleProperty: 'lawId';
    type: 'object';
    visibility: undefined;
  };
}

export const ShiharaiLaw = {
  type: 'object',
  apiName: 'ShiharaiLaw',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'lawId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ShiharaiLaw',
  },
} satisfies ShiharaiLaw & { internalDoNotUseMetadata: { rid: string } } as ShiharaiLaw;
