export const REPO_FULL_NAME = "cloud-itonami/app-itonami-shiharai-actor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-shiharai-actor-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.shiharaiactor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiShiharaiActor" as const;
export const ONTOLOGY_DISPLAY_NAME = "Shiharai Actor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed decision layer for accounts-payable scheduling and release, where an advisor proposes, a governor refuses, and an append-only ledger records both." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/shiharai-actor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ShiharaiInvoice": "invoiceId",
  "ShiharaiProposal": "proposalId",
  "ShiharaiVerdict": "verdictId",
  "ShiharaiLedgerEntry": "entryId",
  "ShiharaiJurisdiction": "jurisdictionId",
  "ShiharaiLaw": "lawId"
} as const;
export const ACTION_BINDINGS = {
  "propose-shiharai": {
    "objectType": "ShiharaiProposal",
    "primaryKey": "proposalId"
  },
  "govern-verdict": {
    "objectType": "ShiharaiVerdict",
    "primaryKey": "verdictId"
  },
  "append-ledger-entry": {
    "objectType": "ShiharaiLedgerEntry",
    "primaryKey": "entryId"
  },
  "register-jurisdiction": {
    "objectType": "ShiharaiJurisdiction",
    "primaryKey": "jurisdictionId"
  },
  "enact-law": {
    "objectType": "ShiharaiLaw",
    "primaryKey": "lawId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
