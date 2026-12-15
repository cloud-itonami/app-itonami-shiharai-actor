import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ShiharaiInvoice } from './ShiharaiInvoice.js';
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

export namespace ShiharaiProposal {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'invoiceId'
    | 'proposalId'
    | 'proposedAmount'
    | 'proposedDate'
    | 'rationale'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly invoice: $SingleLinkAccessor<ShiharaiInvoice>;
    readonly verdicts: ShiharaiVerdict.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'InvoiceId'
     */
    readonly invoiceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposalId'
     */
    readonly proposalId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProposedAmount'
     */
    readonly proposedAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposedDate'
     */
    readonly proposedDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Rationale'
     */
    readonly rationale: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ShiharaiProposal, ShiharaiProposal.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShiharaiProposal.Props = keyof ShiharaiProposal.Props,
  > = $Osdk.Instance<ShiharaiProposal, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShiharaiProposal.Props = keyof ShiharaiProposal.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ShiharaiProposal extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ShiharaiProposal';
  primaryKeyApiName: 'proposalId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ShiharaiProposal.ObjectSet;
    props: ShiharaiProposal.Props;
    linksType: ShiharaiProposal.Links;
    strictProps: ShiharaiProposal.StrictProps;
    requiredProps: 'proposalId';
    apiName: 'ShiharaiProposal';
    description: 'An advisor-generated proposal that a payment may be scheduled against an invoice.';
    displayName: 'Payment Proposal';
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
      invoice: $ObjectMetadata.Link<ShiharaiInvoice, false>;
      verdicts: $ObjectMetadata.Link<ShiharaiVerdict, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'proposalId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'InvoiceId'
       */
      invoiceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalId'
       */
      proposalId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposedAmount'
       */
      proposedAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposedDate'
       */
      proposedDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Rationale'
       */
      rationale: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ShiharaiProposal';
    status: 'ACTIVE';
    titleProperty: 'proposalId';
    type: 'object';
    visibility: undefined;
  };
}

export const ShiharaiProposal = {
  type: 'object',
  apiName: 'ShiharaiProposal',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'proposalId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ShiharaiProposal',
  },
} satisfies ShiharaiProposal & { internalDoNotUseMetadata: { rid: string } } as ShiharaiProposal;
