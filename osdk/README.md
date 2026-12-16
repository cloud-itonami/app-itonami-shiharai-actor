<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-shiharai-actor — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-shiharai-actor-v1`
- **Display Name**: Shiharai Actor Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `shiharaiActorOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `shiharaiActorOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ShiharaiInvoice` (PK: `entityId`) — An incoming supplier invoice that triggers the payment decision pipeline.
- `ShiharaiProposal` (PK: `entityId`) — An advisor-generated proposal that a payment may be scheduled against an invoice.
- `ShiharaiVerdict` (PK: `entityId`) — An independent Governor decision that either permits or refuses a payment proposal.
- `ShiharaiLedgerEntry` (PK: `entityId`) — An append-only ledger record capturing a payment decision event.
- `ShiharaiJurisdiction` (PK: `entityId`) — A registered jurisdiction that defines the legal and regulatory scope for payment decisions.
- `ShiharaiLaw` (PK: `entityId`) — An enacted law or regulation that constrains payment decisions within a jurisdiction.
