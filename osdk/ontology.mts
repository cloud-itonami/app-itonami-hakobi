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
  description: "Common governed interface for cloud-itonami/app-itonami-hakobi under ADR-2608130100 and ADR-0093.",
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

export const objDeliveryClaim = defineObject({
  apiName: "DeliveryClaim",
  displayName: "Delivery Claim",
  pluralDisplayName: "Delivery Claims",
  description: "A claim that data was delivered to a demand endpoint, subject to five verification gates before reward eligibility.",
  primaryKeyPropertyApiName: "claimId",
  titlePropertyApiName: "claimId",
  implementsInterfaces: interfaceMapping,
  properties: {
    claimId: str(),
    segmentNonce: str(),
    bytesDelivered: int(),
    endpointAddress: str(),
    claimTimestamp: ts(),
    claimStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerificationGate = defineObject({
  apiName: "VerificationGate",
  displayName: "Verification Gate",
  pluralDisplayName: "Verification Gates",
  description: "A single gate in the five-gate verification pipeline that a delivery claim must pass.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateType: str(),
    thresholdValue: dbl(),
    gateResult: str(),
    evidenceHash: str(),
    claimId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDemandEndpoint = defineObject({
  apiName: "DemandEndpoint",
  displayName: "Demand Endpoint",
  pluralDisplayName: "Demand Endpoints",
  description: "A network endpoint representing a location where data demand exists and delivery is verified against.",
  primaryKeyPropertyApiName: "endpointId",
  titlePropertyApiName: "endpointId",
  implementsInterfaces: interfaceMapping,
  properties: {
    endpointId: str(),
    endpointLabel: str(),
    demandVolume: int(),
    isActive: bool(),
    lastVerifiedAt: ts(),
    claimId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRewardBasis = defineObject({
  apiName: "RewardBasis",
  displayName: "Reward Basis",
  pluralDisplayName: "Reward Basises",
  description: "The verified delivery record that forms the basis for reward allocation, only created when all gates pass.",
  primaryKeyPropertyApiName: "rewardBasisId",
  titlePropertyApiName: "rewardBasisId",
  implementsInterfaces: interfaceMapping,
  properties: {
    rewardBasisId: str(),
    eligibleBytes: int(),
    additionalityScore: dbl(),
    leakageRatio: dbl(),
    rewardAmount: dbl(),
    basisTimestamp: ts(),
    claimId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeasurementSource = defineObject({
  apiName: "MeasurementSource",
  displayName: "Measurement Source",
  pluralDisplayName: "Measurement Sources",
  description: "A trusted measurement source used to validate delivery claims, with self-report sources having lower trust.",
  primaryKeyPropertyApiName: "sourceId",
  titlePropertyApiName: "sourceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sourceId: str(),
    sourceType: str(),
    trustLevel: dbl(),
    isSelfReport: bool(),
    lastCalibratedAt: ts(),
    claimId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVdtGateRecord = defineObject({
  apiName: "VdtGateRecord",
  displayName: "VDT Gate Record",
  pluralDisplayName: "VDT Gate Records",
  description: "A record from the VDT (Verification Data Trust) gate added in hakobi.vdt, providing an additional trust layer for claims.",
  primaryKeyPropertyApiName: "vdtRecordId",
  titlePropertyApiName: "vdtRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    vdtRecordId: str(),
    trustScore: dbl(),
    gatePassed: bool(),
    evaluationTimestamp: ts(),
    rejectionReason: str(),
    claimId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkClaimHasVerificationGate = defineLink({
  apiName: "claimHasVerificationGate",
  one: {
    object: objDeliveryClaim,
    metadata: {
      apiName: "verificationGates",
      displayName: "verificationGates",
      pluralDisplayName: "verificationGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVerificationGate,
    metadata: {
      apiName: "claims",
      displayName: "claims",
      pluralDisplayName: "claims",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "claimId",
});

export const linkClaimTargetsEndpoint = defineLink({
  apiName: "claimTargetsEndpoint",
  one: {
    object: objDeliveryClaim,
    metadata: {
      apiName: "targetEndpoints",
      displayName: "targetEndpoints",
      pluralDisplayName: "targetEndpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDemandEndpoint,
    metadata: {
      apiName: "claims",
      displayName: "claims",
      pluralDisplayName: "claims",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "claimId",
});

export const linkVerifiedClaimYieldsRewardBasis = defineLink({
  apiName: "verifiedClaimYieldsRewardBasis",
  one: {
    object: objDeliveryClaim,
    metadata: {
      apiName: "rewardBases",
      displayName: "rewardBases",
      pluralDisplayName: "rewardBases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRewardBasis,
    metadata: {
      apiName: "claims",
      displayName: "claims",
      pluralDisplayName: "claims",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "claimId",
});

export const linkClaimUsesMeasurementSource = defineLink({
  apiName: "claimUsesMeasurementSource",
  one: {
    object: objDeliveryClaim,
    metadata: {
      apiName: "measurementSources",
      displayName: "measurementSources",
      pluralDisplayName: "measurementSources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeasurementSource,
    metadata: {
      apiName: "claims",
      displayName: "claims",
      pluralDisplayName: "claims",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "claimId",
});

export const linkClaimSubjectToVdtGate = defineLink({
  apiName: "claimSubjectToVdtGate",
  one: {
    object: objDeliveryClaim,
    metadata: {
      apiName: "vdtGateRecords",
      displayName: "vdtGateRecords",
      pluralDisplayName: "vdtGateRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVdtGateRecord,
    metadata: {
      apiName: "claims",
      displayName: "claims",
      pluralDisplayName: "claims",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "claimId",
});

export const actionSubmitDeliveryClaim = defineCreateObjectAction({
  objectType: objDeliveryClaim,
  apiName: "submit-delivery-claim",
  displayName: "Submit Delivery Claim",
  description: "Creates a new delivery claim record with initial status of pending, requiring segment nonce and endpoint binding.",
  status: "active",
  parameterConfiguration: {
    claimId: reqStr(),
    segmentNonce: reqStr(),
    bytesDelivered: reqInt(),
    endpointAddress: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateAdditionalityGate = defineCreateObjectAction({
  objectType: objVerificationGate,
  apiName: "evaluate-additionality-gate",
  displayName: "Evaluate Additionality Gate",
  description: "Evaluates whether a claim demonstrates genuine external demand (additionality >= 0.3) rather than self-generated traffic.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    gateType: reqStr(),
    thresholdValue: reqDbl(),
    gateResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDetectCircularTraffic = defineCreateObjectAction({
  objectType: objVerificationGate,
  apiName: "detect-circular-traffic",
  displayName: "Detect Circular Traffic",
  description: "Computes the leakage ratio for a claim and rejects if circular/Sybil traffic exceeds 0.5 threshold.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    gateType: reqStr(),
    thresholdValue: reqDbl(),
    gateResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeRewardBasis = defineCreateObjectAction({
  objectType: objRewardBasis,
  apiName: "finalize-reward-basis",
  displayName: "Finalize Reward Basis",
  description: "Creates a reward basis record only when all five verification gates have passed and VDT gate is satisfied.",
  status: "active",
  parameterConfiguration: {
    rewardBasisId: reqStr(),
    eligibleBytes: reqInt(),
    additionalityScore: reqDbl(),
    leakageRatio: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCalibrateMeasurementSource = defineCreateObjectAction({
  objectType: objMeasurementSource,
  apiName: "calibrate-measurement-source",
  displayName: "Calibrate Measurement Source",
  description: "Updates the trust level and calibration timestamp for a measurement source, flagging self-report sources.",
  status: "active",
  parameterConfiguration: {
    sourceId: reqStr(),
    sourceType: reqStr(),
    trustLevel: reqDbl(),
    isSelfReport: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
