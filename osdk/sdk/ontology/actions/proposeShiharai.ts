import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeShiharai {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    invoiceId: {
      displayName: 'InvoiceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedAmount: {
      displayName: 'ProposedAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    proposedDate: {
      displayName: 'ProposedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    rationale: {
      displayName: 'Rationale';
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
   * Create a new payment proposal against an invoice, acting as the advisor node.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invoiceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly proposedAmount: ActionParam.PrimitiveType<'double'>;

    readonly proposedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly rationale: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new payment proposal against an invoice, acting as the advisor node.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeShiharai.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeShiharai.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new payment proposal against an invoice, acting as the advisor node.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [invoiceId]
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"double">} proposedAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedDate
 * @param {ActionParam.PrimitiveType<"string">} rationale
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeShiharai extends ActionDefinition<proposeShiharai.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeShiharai';
    description: 'Create a new payment proposal against an invoice, acting as the advisor node.';
    displayName: 'Propose Payment';
    modifiedEntities: {
      ShiharaiProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeShiharai.ParamsDefinition;
    rid: 'ri.action.propose-shiharai';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-shiharai';

    signatures: proposeShiharai.Signatures;
  };
  apiName: 'proposeShiharai';
  type: 'action';
  unsanitizedApiName: 'propose-shiharai';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeShiharai: proposeShiharai = {
  apiName: 'proposeShiharai',
  type: 'action',
  unsanitizedApiName: 'propose-shiharai',
  osdkMetadata: $osdkMetadata,
};
