export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6491" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-649-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.financialleasingisic6491" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6491" as const;
export const ONTOLOGY_DISPLAY_NAME = "Financial Leasing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the ISIC Rev.5 6491 financial leasing actor covering lease intake, jurisdiction assessment, creditworthiness screening, and lease-funding disbursement." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/financial-leasing-isic-6491-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LeaseApplication": "entityId",
  "JurisdictionAssessment": "entityId",
  "CreditworthinessScreening": "entityId",
  "LeaseFundingDisbursement": "entityId",
  "LeasingGovernor": "entityId",
  "LeaseRegistryEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-lease-application": {
    "objectType": "LeaseApplication",
    "primaryKey": "entityId"
  },
  "run-jurisdiction-assessment": {
    "objectType": "JurisdictionAssessment",
    "primaryKey": "entityId"
  },
  "execute-credit-screening": {
    "objectType": "CreditworthinessScreening",
    "primaryKey": "entityId"
  },
  "approve-and-disburse": {
    "objectType": "LeaseFundingDisbursement",
    "primaryKey": "entityId"
  },
  "escalate-to-governor": {
    "objectType": "LeasingGovernor",
    "primaryKey": "entityId"
  },
  "archive-registry-entry": {
    "objectType": "LeaseRegistryEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
