import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitLeaseApplication {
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
    isComplete: {
      displayName: 'IsComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    leaseTermMonths: {
      displayName: 'LeaseTermMonths';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    lesseeJurisdiction: {
      displayName: 'LesseeJurisdiction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lesseeName: {
      displayName: 'LesseeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestedAmount: {
      displayName: 'RequestedAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Creates a new lease application record and transitions it to the intake phase.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly leaseTermMonths?: ActionParam.PrimitiveType<'integer'> | null;

    readonly lesseeJurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly lesseeName: ActionParam.PrimitiveType<'string'>;

    readonly requestedAmount: ActionParam.PrimitiveType<'double'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new lease application record and transitions it to the intake phase.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitLeaseApplication.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitLeaseApplication.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new lease application record and transitions it to the intake phase.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplete]
 * @param {ActionParam.PrimitiveType<"integer">} [leaseTermMonths]
 * @param {ActionParam.PrimitiveType<"string">} lesseeJurisdiction
 * @param {ActionParam.PrimitiveType<"string">} lesseeName
 * @param {ActionParam.PrimitiveType<"double">} requestedAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitLeaseApplication extends ActionDefinition<submitLeaseApplication.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitLeaseApplication';
    description: 'Creates a new lease application record and transitions it to the intake phase.';
    displayName: 'Submit Lease Application';
    modifiedEntities: {
      LeaseApplication: {
        created: true;
        modified: false;
      };
    };
    parameters: submitLeaseApplication.ParamsDefinition;
    rid: 'ri.action.submit-lease-application';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-lease-application';

    signatures: submitLeaseApplication.Signatures;
  };
  apiName: 'submitLeaseApplication';
  type: 'action';
  unsanitizedApiName: 'submit-lease-application';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitLeaseApplication: submitLeaseApplication = {
  apiName: 'submitLeaseApplication',
  type: 'action',
  unsanitizedApiName: 'submit-lease-application',
  osdkMetadata: $osdkMetadata,
};
