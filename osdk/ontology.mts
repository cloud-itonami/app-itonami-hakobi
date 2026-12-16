import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDeliveryClaim = defineObject({
  apiName: "DeliveryClaim",
  displayName: "Delivery Claim",
  pluralDisplayName: "Delivery Claims",
  description: "A claim that data was delivered to a demand endpoint, subject to five verification gates before becoming reward-eligible.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimId: str(),
    segmentNonce: str(),
    bytesDelivered: int(),
    claimTimestamp: ts(),
    claimStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDemandEndpoint = defineObject({
  apiName: "DemandEndpoint",
  displayName: "Demand Endpoint",
  pluralDisplayName: "Demand Endpoints",
  description: "A network endpoint representing genuine demand for data delivery, used to validate additionality.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    endpointId: str(),
    endpointAddress: str(),
    demandVolume: dbl(),
    lastActiveTimestamp: ts(),
    isGenuineDemand: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeasurementSource = defineObject({
  apiName: "MeasurementSource",
  displayName: "Measurement Source",
  pluralDisplayName: "Measurement Sources",
  description: "A trusted measurement source providing baseline-path and leakage data for delivery verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceId: str(),
    sourceType: str(),
    trustScore: dbl(),
    baselinePathDigest: str(),
    leakageRatio: dbl(),
    lastCalibratedTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRewardBasis = defineObject({
  apiName: "RewardBasis",
  displayName: "Reward Basis",
  pluralDisplayName: "Reward Basises",
  description: "The finalized reward basis derived only from verified delivery claims that passed all five gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    basisId: str(),
    totalVerifiedBytes: int(),
    additionalityScore: dbl(),
    finalizedTimestamp: ts(),
    isFinalized: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerificationGate = defineObject({
  apiName: "VerificationGate",
  displayName: "Verification Gate",
  pluralDisplayName: "Verification Gates",
  description: "A single verification gate (one of five) that a delivery claim must pass to become reward-eligible.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateId: str(),
    gateType: str(),
    thresholdValue: dbl(),
    observedValue: dbl(),
    gatePassed: bool(),
    evaluationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVdtGateRecord = defineObject({
  apiName: "VdtGateRecord",
  displayName: "VDT Gate Record",
  pluralDisplayName: "VDT Gate Records",
  description: "A record of a single gate evaluation within a delivery claim's verification pipeline, tracking pass/fail and evidence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordId: str(),
    evidenceDigest: str(),
    rejectionReason: str(),
    isCircularTraffic: bool(),
    evaluationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkClaimToDemandEndpoint = defineLink({
  apiName: "claimToDemandEndpoint",
  one: {
    object: objDeliveryClaim,
    metadata: {
      apiName: "demandEndpoints",
      displayName: "demandEndpoints",
      pluralDisplayName: "demandEndpoints",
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
  manyForeignKeyProperty: "entityId",
});

export const linkClaimToMeasurementSource = defineLink({
  apiName: "claimToMeasurementSource",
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
  manyForeignKeyProperty: "entityId",
});

export const linkClaimToVerificationGate = defineLink({
  apiName: "claimToVerificationGate",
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
  manyForeignKeyProperty: "entityId",
});

export const linkVerificationGateToVdtRecord = defineLink({
  apiName: "verificationGateToVdtRecord",
  one: {
    object: objVerificationGate,
    metadata: {
      apiName: "vdtRecords",
      displayName: "vdtRecords",
      pluralDisplayName: "vdtRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVdtGateRecord,
    metadata: {
      apiName: "verificationGate",
      displayName: "verificationGate",
      pluralDisplayName: "verificationGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerifiedClaimToRewardBasis = defineLink({
  apiName: "verifiedClaimToRewardBasis",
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
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "hakobiDeliveryVerificationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "hakobiDeliveryVerificationGovernedRecords",
      displayName: "hakobiDeliveryVerificationGovernedRecords",
      pluralDisplayName: "hakobiDeliveryVerificationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryClaim,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "hakobiDeliveryVerificationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "hakobiDeliveryVerificationDomainItems",
      displayName: "hakobiDeliveryVerificationDomainItems",
      pluralDisplayName: "hakobiDeliveryVerificationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryClaim,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSubmitDeliveryClaim = defineCreateObjectAction({
  objectType: objDeliveryClaim,
  apiName: "submit-delivery-claim",
  displayName: "Submit Delivery Claim",
  description: "Submit a new delivery claim with segment nonce, bytes delivered, and initial claim status set to pending.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimId: reqStr(),
    segmentNonce: reqStr(),
    bytesDelivered: reqInt(),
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
  description: "Evaluate whether a claim's traffic demonstrates genuine demand (additionality >= 0.3) rather than self-generated traffic.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateId: reqStr(),
    gateType: reqStr(),
    thresholdValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDetectCircularTraffic = defineCreateObjectAction({
  objectType: objVdtGateRecord,
  apiName: "detect-circular-traffic",
  displayName: "Detect Circular Traffic",
  description: "Check for circular or Sybil traffic patterns and set leakage ratio; reject if leakage exceeds 0.5.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordId: reqStr(),
    evidenceDigest: reqStr(),
    rejectionReason: reqStr(),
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
  description: "Recalibrate a measurement source's trust score and baseline path digest to ensure ongoing reliability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceId: reqStr(),
    sourceType: reqStr(),
    trustScore: reqDbl(),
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
  description: "Finalize a reward basis from all verified claims, making it immutable and marking it as finalized.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    basisId: reqStr(),
    totalVerifiedBytes: reqInt(),
    additionalityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
