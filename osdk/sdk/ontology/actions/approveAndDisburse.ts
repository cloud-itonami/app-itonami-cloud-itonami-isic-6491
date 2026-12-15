import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveAndDisburse {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disbursedAmount: {
      displayName: 'DisbursedAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    disbursedAt: {
      displayName: 'DisbursedAt';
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
    fundingSource: {
      displayName: 'FundingSource';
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
    isFullyRepaid: {
      displayName: 'IsFullyRepaid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    repaymentSchedule: {
      displayName: 'RepaymentSchedule';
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
   * Approves the lease and initiates fund disbursement after all gates pass.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disbursedAmount: ActionParam.PrimitiveType<'double'>;

    readonly disbursedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fundingSource: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFullyRepaid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly repaymentSchedule?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves the lease and initiates fund disbursement after all gates pass.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveAndDisburse.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveAndDisburse.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves the lease and initiates fund disbursement after all gates pass.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} disbursedAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} disbursedAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fundingSource
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFullyRepaid]
 * @param {ActionParam.PrimitiveType<"string">} [repaymentSchedule]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveAndDisburse extends ActionDefinition<approveAndDisburse.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveAndDisburse';
    description: 'Approves the lease and initiates fund disbursement after all gates pass.';
    displayName: 'Approve and Disburse';
    modifiedEntities: {
      LeaseFundingDisbursement: {
        created: true;
        modified: false;
      };
    };
    parameters: approveAndDisburse.ParamsDefinition;
    rid: 'ri.action.approve-and-disburse';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-and-disburse';

    signatures: approveAndDisburse.Signatures;
  };
  apiName: 'approveAndDisburse';
  type: 'action';
  unsanitizedApiName: 'approve-and-disburse';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveAndDisburse: approveAndDisburse = {
  apiName: 'approveAndDisburse',
  type: 'action',
  unsanitizedApiName: 'approve-and-disburse',
  osdkMetadata: $osdkMetadata,
};
