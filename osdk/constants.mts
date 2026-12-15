export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hakobi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hakobi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hakobideliveryverification" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHakobi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hakobi Delivery Verification Ontology" as const;
export const ONTOLOGY_SUMMARY = "A trustless proof-of-useful-delivery ontology that models network delivery claims, verification gates, and reward basis for the hakobi kernel." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hakobi-delivery-verification-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DeliveryClaim": "claimId",
  "VerificationGate": "gateId",
  "DemandEndpoint": "endpointId",
  "RewardBasis": "rewardBasisId",
  "MeasurementSource": "sourceId",
  "VdtGateRecord": "vdtRecordId"
} as const;
export const ACTION_BINDINGS = {
  "submit-delivery-claim": {
    "objectType": "DeliveryClaim",
    "primaryKey": "claimId"
  },
  "evaluate-additionality-gate": {
    "objectType": "VerificationGate",
    "primaryKey": "gateId"
  },
  "detect-circular-traffic": {
    "objectType": "VerificationGate",
    "primaryKey": "gateId"
  },
  "finalize-reward-basis": {
    "objectType": "RewardBasis",
    "primaryKey": "rewardBasisId"
  },
  "calibrate-measurement-source": {
    "objectType": "MeasurementSource",
    "primaryKey": "sourceId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
