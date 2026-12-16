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
    advisorRationale: {
      displayName: 'AdvisorRationale';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    proposedAmount: {
      displayName: 'ProposedAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    proposedCurrency: {
      displayName: 'ProposedCurrency';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedDate: {
      displayName: 'ProposedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Creates a new payment proposal from an advisor node against an invoice, recording the proposed amount, date, and rationale.
   */
  export interface Params {
    readonly advisorRationale?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposedAmount: ActionParam.PrimitiveType<'double'>;

    readonly proposedCurrency: ActionParam.PrimitiveType<'string'>;

    readonly proposedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new payment proposal from an advisor node against an invoice, recording the proposed amount, date, and rationale.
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
 * Creates a new payment proposal from an advisor node against an invoice, recording the proposed amount, date, and rationale.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [advisorRationale]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} proposedAmount
 * @param {ActionParam.PrimitiveType<"string">} proposedCurrency
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedDate
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeShiharai extends ActionDefinition<proposeShiharai.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeShiharai';
    description: 'Creates a new payment proposal from an advisor node against an invoice, recording the proposed amount, date, and rationale.';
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
