import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerJurisdiction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    active: {
      displayName: 'Active';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ceilingAmount: {
      displayName: 'CeilingAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveFrom: {
      displayName: 'EffectiveFrom';
      multiplicity: false;
      nullable: true;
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
    jurisdictionId: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    regionCode: {
      displayName: 'RegionCode';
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
   * Register a new jurisdiction with its ceiling amount and effective date.
   */
  export interface Params {
    readonly active: ActionParam.PrimitiveType<'boolean'>;

    readonly ceilingAmount: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveFrom?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionId: ActionParam.PrimitiveType<'string'>;

    readonly regionCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new jurisdiction with its ceiling amount and effective date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerJurisdiction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerJurisdiction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new jurisdiction with its ceiling amount and effective date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} active
 * @param {ActionParam.PrimitiveType<"double">} ceilingAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveFrom]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionId
 * @param {ActionParam.PrimitiveType<"string">} regionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerJurisdiction extends ActionDefinition<registerJurisdiction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerJurisdiction';
    description: 'Register a new jurisdiction with its ceiling amount and effective date.';
    displayName: 'Register Jurisdiction';
    modifiedEntities: {
      ShiharaiJurisdiction: {
        created: true;
        modified: false;
      };
    };
    parameters: registerJurisdiction.ParamsDefinition;
    rid: 'ri.action.register-jurisdiction';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-jurisdiction';

    signatures: registerJurisdiction.Signatures;
  };
  apiName: 'registerJurisdiction';
  type: 'action';
  unsanitizedApiName: 'register-jurisdiction';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerJurisdiction: registerJurisdiction = {
  apiName: 'registerJurisdiction',
  type: 'action',
  unsanitizedApiName: 'register-jurisdiction',
  osdkMetadata: $osdkMetadata,
};
