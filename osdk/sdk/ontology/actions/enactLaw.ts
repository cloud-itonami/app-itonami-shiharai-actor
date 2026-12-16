import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enactLaw {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    enactedAt: {
      displayName: 'EnactedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isEnforced: {
      displayName: 'IsEnforced';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lawBody: {
      displayName: 'LawBody';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lawIdentifier: {
      displayName: 'LawIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lawTitle: {
      displayName: 'LawTitle';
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
   * Enacts a new payment law or regulation within a jurisdiction, binding it to the governance pipeline.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enactedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnforced?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lawBody: ActionParam.PrimitiveType<'string'>;

    readonly lawIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly lawTitle: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enacts a new payment law or regulation within a jurisdiction, binding it to the governance pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enactLaw.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enactLaw.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enacts a new payment law or regulation within a jurisdiction, binding it to the governance pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [enactedAt]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnforced]
 * @param {ActionParam.PrimitiveType<"string">} lawBody
 * @param {ActionParam.PrimitiveType<"string">} lawIdentifier
 * @param {ActionParam.PrimitiveType<"string">} lawTitle
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enactLaw extends ActionDefinition<enactLaw.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enactLaw';
    description: 'Enacts a new payment law or regulation within a jurisdiction, binding it to the governance pipeline.';
    displayName: 'Enact Law';
    modifiedEntities: {
      ShiharaiLaw: {
        created: true;
        modified: false;
      };
    };
    parameters: enactLaw.ParamsDefinition;
    rid: 'ri.action.enact-law';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enact-law';

    signatures: enactLaw.Signatures;
  };
  apiName: 'enactLaw';
  type: 'action';
  unsanitizedApiName: 'enact-law';
  osdkMetadata: typeof $osdkMetadata;
}

export const enactLaw: enactLaw = {
  apiName: 'enactLaw',
  type: 'action',
  unsanitizedApiName: 'enact-law',
  osdkMetadata: $osdkMetadata,
};
