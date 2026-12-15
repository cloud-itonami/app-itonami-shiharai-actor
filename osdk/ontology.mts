import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-shiharai-actor under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objShiharaiInvoice = defineObject({
  apiName: "ShiharaiInvoice",
  displayName: "Invoice",
  pluralDisplayName: "Invoices",
  description: "An incoming supplier invoice that triggers a payment decision.",
  primaryKeyPropertyApiName: "invoiceId",
  titlePropertyApiName: "invoiceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    invoiceId: str(),
    supplierName: str(),
    totalAmount: dbl(),
    issueDate: ts(),
    currency: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShiharaiProposal = defineObject({
  apiName: "ShiharaiProposal",
  displayName: "Payment Proposal",
  pluralDisplayName: "Payment Proposals",
  description: "An advisor-generated proposal that a payment may be scheduled against an invoice.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    proposedAmount: dbl(),
    proposedDate: ts(),
    rationale: str(),
    invoiceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShiharaiVerdict = defineObject({
  apiName: "ShiharaiVerdict",
  displayName: "Governor Verdict",
  pluralDisplayName: "Governor Verdicts",
  description: "An independent governor decision that either permits or refuses a payment proposal.",
  primaryKeyPropertyApiName: "verdictId",
  titlePropertyApiName: "verdictId",
  implementsInterfaces: interfaceMapping,
  properties: {
    verdictId: str(),
    decision: str(),
    refusalReason: str(),
    conformanceScore: dbl(),
    decidedAt: ts(),
    proposalId: str(),
    lawId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShiharaiLedgerEntry = defineObject({
  apiName: "ShiharaiLedgerEntry",
  displayName: "Ledger Entry",
  pluralDisplayName: "Ledger Entrys",
  description: "An append-only record of a scheduling or release decision.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventType: str(),
    recordedAt: ts(),
    immutable: bool(),
    amount: dbl(),
    verdictId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShiharaiJurisdiction = defineObject({
  apiName: "ShiharaiJurisdiction",
  displayName: "Jurisdiction",
  pluralDisplayName: "Jurisdictions",
  description: "A jurisdictional boundary that constrains which payments may be processed.",
  primaryKeyPropertyApiName: "jurisdictionId",
  titlePropertyApiName: "jurisdictionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    jurisdictionId: str(),
    regionCode: str(),
    active: bool(),
    ceilingAmount: dbl(),
    effectiveFrom: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShiharaiLaw = defineObject({
  apiName: "ShiharaiLaw",
  displayName: "Law",
  pluralDisplayName: "Laws",
  description: "A legal rule or statute that the governor enforces during verdict evaluation.",
  primaryKeyPropertyApiName: "lawId",
  titlePropertyApiName: "lawId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lawId: str(),
    lawName: str(),
    constraintType: str(),
    severity: int(),
    enactedAt: ts(),
    jurisdictionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkInvoiceHasProposal = defineLink({
  apiName: "invoiceHasProposal",
  one: {
    object: objShiharaiInvoice,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShiharaiProposal,
    metadata: {
      apiName: "invoice",
      displayName: "invoice",
      pluralDisplayName: "invoice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "invoiceId",
});

export const linkProposalReceivedVerdict = defineLink({
  apiName: "proposalReceivedVerdict",
  one: {
    object: objShiharaiProposal,
    metadata: {
      apiName: "verdicts",
      displayName: "verdicts",
      pluralDisplayName: "verdicts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShiharaiVerdict,
    metadata: {
      apiName: "proposal",
      displayName: "proposal",
      pluralDisplayName: "proposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkVerdictProducedLedgerEntry = defineLink({
  apiName: "verdictProducedLedgerEntry",
  one: {
    object: objShiharaiVerdict,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShiharaiLedgerEntry,
    metadata: {
      apiName: "verdict",
      displayName: "verdict",
      pluralDisplayName: "verdict",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "verdictId",
});

export const linkJurisdictionConstrainsLaw = defineLink({
  apiName: "jurisdictionConstrainsLaw",
  one: {
    object: objShiharaiJurisdiction,
    metadata: {
      apiName: "laws",
      displayName: "laws",
      pluralDisplayName: "laws",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShiharaiLaw,
    metadata: {
      apiName: "jurisdiction",
      displayName: "jurisdiction",
      pluralDisplayName: "jurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jurisdictionId",
});

export const linkLawEnforcedByVerdict = defineLink({
  apiName: "lawEnforcedByVerdict",
  one: {
    object: objShiharaiLaw,
    metadata: {
      apiName: "verdicts",
      displayName: "verdicts",
      pluralDisplayName: "verdicts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShiharaiVerdict,
    metadata: {
      apiName: "law",
      displayName: "law",
      pluralDisplayName: "law",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lawId",
});

export const actionProposeShiharai = defineCreateObjectAction({
  objectType: objShiharaiProposal,
  apiName: "propose-shiharai",
  displayName: "Propose Payment",
  description: "Create a new payment proposal against an invoice, acting as the advisor node.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    proposedAmount: reqDbl(),
    proposedDate: reqTs(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGovernVerdict = defineCreateObjectAction({
  objectType: objShiharaiVerdict,
  apiName: "govern-verdict",
  displayName: "Issue Verdict",
  description: "Evaluate a proposal against jurisdiction and law constraints and emit a permit or refuse verdict.",
  status: "active",
  parameterConfiguration: {
    verdictId: reqStr(),
    decision: reqStr(),
    refusalReason: reqStr(),
    conformanceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendLedgerEntry = defineCreateObjectAction({
  objectType: objShiharaiLedgerEntry,
  apiName: "append-ledger-entry",
  displayName: "Append Ledger Entry",
  description: "Append an immutable record to the ledger when a verdict is issued.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    eventType: reqStr(),
    recordedAt: reqTs(),
    immutable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterJurisdiction = defineCreateObjectAction({
  objectType: objShiharaiJurisdiction,
  apiName: "register-jurisdiction",
  displayName: "Register Jurisdiction",
  description: "Register a new jurisdiction with its ceiling amount and effective date.",
  status: "active",
  parameterConfiguration: {
    jurisdictionId: reqStr(),
    regionCode: reqStr(),
    active: reqBool(),
    ceilingAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnactLaw = defineCreateObjectAction({
  objectType: objShiharaiLaw,
  apiName: "enact-law",
  displayName: "Enact Law",
  description: "Register a new legal constraint that the governor must enforce.",
  status: "active",
  parameterConfiguration: {
    lawId: reqStr(),
    lawName: reqStr(),
    constraintType: reqStr(),
    severity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
