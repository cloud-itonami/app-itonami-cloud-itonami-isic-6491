import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objLeaseApplication = defineObject({
  apiName: "LeaseApplication",
  displayName: "Lease Application",
  pluralDisplayName: "Lease Applications",
  description: "A single lease intake record submitted by a lessee seeking financial leasing under ISIC 6491.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lesseeName: str(),
    lesseeJurisdiction: str(),
    requestedAmount: dbl(),
    leaseTermMonths: int(),
    submittedAt: ts(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionAssessment = defineObject({
  apiName: "JurisdictionAssessment",
  displayName: "Jurisdiction Assessment",
  pluralDisplayName: "Jurisdiction Assessments",
  description: "Regulatory and legal assessment of the lessee's operating jurisdiction for leasing eligibility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    regulatoryStatus: str(),
    riskScore: dbl(),
    assessedAt: ts(),
    isEligible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCreditworthinessScreening = defineObject({
  apiName: "CreditworthinessScreening",
  displayName: "Creditworthiness Screening",
  pluralDisplayName: "Creditworthiness Screenings",
  description: "Credit risk evaluation of the lessee including financial statements, scoring, and screening outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    creditScore: int(),
    screeningOutcome: str(),
    collateralValue: dbl(),
    screenedAt: ts(),
    isProvisional: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLeaseFundingDisbursement = defineObject({
  apiName: "LeaseFundingDisbursement",
  displayName: "Lease Funding Disbursement",
  pluralDisplayName: "Lease Funding Disbursements",
  description: "Record of funds disbursed against an approved lease, including funding source and payment schedule.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    disbursedAmount: dbl(),
    fundingSource: str(),
    disbursedAt: ts(),
    repaymentSchedule: str(),
    isFullyRepaid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLeasingGovernor = defineObject({
  apiName: "LeasingGovernor",
  displayName: "Leasing Governor",
  pluralDisplayName: "Leasing Governors",
  description: "Governance entity that oversees the leasing pipeline, enforcing policy gates and audit compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorName: str(),
    policyVersion: str(),
    lastAuditAt: ts(),
    isActive: bool(),
    escalationThreshold: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLeaseRegistryEntry = defineObject({
  apiName: "LeaseRegistryEntry",
  displayName: "Lease Registry Entry",
  pluralDisplayName: "Lease Registry Entrys",
  description: "Immutable registry record tracking the lifecycle state of each lease from intake through disbursement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    leaseReference: str(),
    currentPhase: str(),
    registeredAt: ts(),
    isArchived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkApplicationHasAssessment = defineLink({
  apiName: "applicationHasAssessment",
  one: {
    object: objLeaseApplication,
    metadata: {
      apiName: "jurisdictionAssessments",
      displayName: "jurisdictionAssessments",
      pluralDisplayName: "jurisdictionAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "application",
      displayName: "application",
      pluralDisplayName: "application",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApplicationHasScreening = defineLink({
  apiName: "applicationHasScreening",
  one: {
    object: objLeaseApplication,
    metadata: {
      apiName: "creditScreenings",
      displayName: "creditScreenings",
      pluralDisplayName: "creditScreenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCreditworthinessScreening,
    metadata: {
      apiName: "application",
      displayName: "application",
      pluralDisplayName: "application",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScreeningLeadsToDisbursement = defineLink({
  apiName: "screeningLeadsToDisbursement",
  one: {
    object: objCreditworthinessScreening,
    metadata: {
      apiName: "fundings",
      displayName: "fundings",
      pluralDisplayName: "fundings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLeaseFundingDisbursement,
    metadata: {
      apiName: "screening",
      displayName: "screening",
      pluralDisplayName: "screening",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorOverseesRegistry = defineLink({
  apiName: "governorOverseesRegistry",
  one: {
    object: objLeasingGovernor,
    metadata: {
      apiName: "registryEntries",
      displayName: "registryEntries",
      pluralDisplayName: "registryEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLeaseRegistryEntry,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistryTracksApplication = defineLink({
  apiName: "registryTracksApplication",
  one: {
    object: objLeaseRegistryEntry,
    metadata: {
      apiName: "applications",
      displayName: "applications",
      pluralDisplayName: "applications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLeaseApplication,
    metadata: {
      apiName: "registryEntry",
      displayName: "registryEntry",
      pluralDisplayName: "registryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitLeaseApplication = defineCreateObjectAction({
  objectType: objLeaseApplication,
  apiName: "submit-lease-application",
  displayName: "Submit Lease Application",
  description: "Creates a new lease application record and transitions it to the intake phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lesseeName: reqStr(),
    lesseeJurisdiction: reqStr(),
    requestedAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunJurisdictionAssessment = defineCreateObjectAction({
  objectType: objJurisdictionAssessment,
  apiName: "run-jurisdiction-assessment",
  displayName: "Run Jurisdiction Assessment",
  description: "Executes the automated jurisdiction eligibility check for a lease application.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    regulatoryStatus: reqStr(),
    riskScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteCreditScreening = defineCreateObjectAction({
  objectType: objCreditworthinessScreening,
  apiName: "execute-credit-screening",
  displayName: "Execute Credit Screening",
  description: "Triggers the creditworthiness evaluation pipeline for a lessee.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    creditScore: reqInt(),
    screeningOutcome: reqStr(),
    collateralValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveAndDisburse = defineCreateObjectAction({
  objectType: objLeaseFundingDisbursement,
  apiName: "approve-and-disburse",
  displayName: "Approve and Disburse",
  description: "Approves the lease and initiates fund disbursement after all gates pass.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    disbursedAmount: reqDbl(),
    fundingSource: reqStr(),
    disbursedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateToGovernor = defineCreateObjectAction({
  objectType: objLeasingGovernor,
  apiName: "escalate-to-governor",
  displayName: "Escalate to Governor",
  description: "Escalates a lease case to the governor when risk thresholds are exceeded.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorName: reqStr(),
    policyVersion: reqStr(),
    lastAuditAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveRegistryEntry = defineCreateObjectAction({
  objectType: objLeaseRegistryEntry,
  apiName: "archive-registry-entry",
  displayName: "Archive Registry Entry",
  description: "Archives a closed lease registry entry after final repayment or termination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    leaseReference: reqStr(),
    currentPhase: reqStr(),
    registeredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
