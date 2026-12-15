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
    constraintType: {
      displayName: 'ConstraintType';
      multiplicity: false;
      nullable: false;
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
    jurisdictionId: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    lawId: {
      displayName: 'LawId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lawName: {
      displayName: 'LawName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    severity: {
      displayName: 'Severity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Register a new legal constraint that the governor must enforce.
   */
  export interface Params {
    readonly constraintType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enactedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly lawId: ActionParam.PrimitiveType<'string'>;

    readonly lawName: ActionParam.PrimitiveType<'string'>;

    readonly severity: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new legal constraint that the governor must enforce.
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
 * Register a new legal constraint that the governor must enforce.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} constraintType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [enactedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [jurisdictionId]
 * @param {ActionParam.PrimitiveType<"string">} lawId
 * @param {ActionParam.PrimitiveType<"string">} lawName
 * @param {ActionParam.PrimitiveType<"integer">} severity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enactLaw extends ActionDefinition<enactLaw.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enactLaw';
    description: 'Register a new legal constraint that the governor must enforce.';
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
