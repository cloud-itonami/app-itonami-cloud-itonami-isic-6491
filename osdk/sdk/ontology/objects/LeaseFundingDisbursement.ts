import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CreditworthinessScreening } from './CreditworthinessScreening.js';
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

export namespace LeaseFundingDisbursement {
  export type PropertyKeys =
    | 'createdAt'
    | 'disbursedAmount'
    | 'disbursedAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'fundingSource'
    | 'governanceStatus'
    | 'isFullyRepaid'
    | 'repaymentSchedule'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly screening: $SingleLinkAccessor<CreditworthinessScreening>;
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
     *   display name: 'DisbursedAmount'
     */
    readonly disbursedAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisbursedAt'
     */
    readonly disbursedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FundingSource'
     */
    readonly fundingSource: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsFullyRepaid'
     */
    readonly isFullyRepaid: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepaymentSchedule'
     */
    readonly repaymentSchedule: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<LeaseFundingDisbursement, LeaseFundingDisbursement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LeaseFundingDisbursement.Props = keyof LeaseFundingDisbursement.Props,
  > = $Osdk.Instance<LeaseFundingDisbursement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LeaseFundingDisbursement.Props = keyof LeaseFundingDisbursement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LeaseFundingDisbursement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LeaseFundingDisbursement';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LeaseFundingDisbursement.ObjectSet;
    props: LeaseFundingDisbursement.Props;
    linksType: LeaseFundingDisbursement.Links;
    strictProps: LeaseFundingDisbursement.StrictProps;
    requiredProps: 'entityId';
    apiName: 'LeaseFundingDisbursement';
    description: 'Record of funds disbursed against an approved lease, including funding source and payment schedule.';
    displayName: 'Lease Funding Disbursement';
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
      screening: $ObjectMetadata.Link<CreditworthinessScreening, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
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
       *   display name: 'DisbursedAmount'
       */
      disbursedAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisbursedAt'
       */
      disbursedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FundingSource'
       */
      fundingSource: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsFullyRepaid'
       */
      isFullyRepaid: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepaymentSchedule'
       */
      repaymentSchedule: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.LeaseFundingDisbursement';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const LeaseFundingDisbursement = {
  type: 'object',
  apiName: 'LeaseFundingDisbursement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LeaseFundingDisbursement',
  },
} satisfies LeaseFundingDisbursement & { internalDoNotUseMetadata: { rid: string } } as LeaseFundingDisbursement;
