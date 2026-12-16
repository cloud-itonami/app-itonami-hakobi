<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-hakobi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-hakobi-v1`
- **Display Name**: Hakobi Delivery Verification Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `hakobiDeliveryVerificationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `hakobiDeliveryVerificationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DeliveryClaim` (PK: `entityId`) — A claim that data was delivered to a demand endpoint, subject to five verification gates before becoming reward-eligible.
- `DemandEndpoint` (PK: `entityId`) — A network endpoint representing genuine demand for data delivery, used to validate additionality.
- `MeasurementSource` (PK: `entityId`) — A trusted measurement source providing baseline-path and leakage data for delivery verification.
- `RewardBasis` (PK: `entityId`) — The finalized reward basis derived only from verified delivery claims that passed all five gates.
- `VerificationGate` (PK: `entityId`) — A single verification gate (one of five) that a delivery claim must pass to become reward-eligible.
- `VdtGateRecord` (PK: `entityId`) — A record of a single gate evaluation within a delivery claim's verification pipeline, tracking pass/fail and evidence.
