export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hakobi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hakobi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hakobideliveryverification" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHakobi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hakobi Delivery Verification Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for proving useful network delivery through five verification gates, ensuring only non-circular, additionality-validated traffic earns reward basis." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "hakobiDeliveryVerificationToRepositoryAnchor",
    "fromObject": "DeliveryClaim",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "hakobiDeliveryVerificationToCanonicalParent",
    "fromObject": "DeliveryClaim",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/hakobi-delivery-verification-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DeliveryClaim": "entityId",
  "DemandEndpoint": "entityId",
  "MeasurementSource": "entityId",
  "RewardBasis": "entityId",
  "VerificationGate": "entityId",
  "VdtGateRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-delivery-claim": {
    "objectType": "DeliveryClaim",
    "primaryKey": "entityId"
  },
  "evaluate-additionality-gate": {
    "objectType": "VerificationGate",
    "primaryKey": "entityId"
  },
  "detect-circular-traffic": {
    "objectType": "VdtGateRecord",
    "primaryKey": "entityId"
  },
  "calibrate-measurement-source": {
    "objectType": "MeasurementSource",
    "primaryKey": "entityId"
  },
  "finalize-reward-basis": {
    "objectType": "RewardBasis",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
