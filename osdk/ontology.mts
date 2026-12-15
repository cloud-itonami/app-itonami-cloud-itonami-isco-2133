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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2133 under ADR-2608130100 and ADR-0093.",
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

export const objEnvironmentalMonitoringStation = defineObject({
  apiName: "EnvironmentalMonitoringStation",
  displayName: "Environmental Monitoring Station",
  pluralDisplayName: "Environmental Monitoring Stations",
  description: "A physical or virtual station that records environmental parameters such as air quality, water quality, soil composition, and noise levels.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stationCode: str(),
    latitude: dbl(),
    longitude: dbl(),
    commissionDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContaminationAssessment = defineObject({
  apiName: "ContaminationAssessment",
  displayName: "Contamination Assessment",
  pluralDisplayName: "Contamination Assessments",
  description: "An assessment record documenting findings of contamination or pollution risk at a monitored site, including severity classification and recommended remediation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentDate: ts(),
    severityLevel: str(),
    contaminantType: str(),
    riskScore: dbl(),
    isEscalated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnvironmentalReport = defineObject({
  apiName: "EnvironmentalReport",
  displayName: "Environmental Assessment Report",
  pluralDisplayName: "Environmental Assessment Reports",
  description: "A formal report prepared for regulatory review summarizing environmental monitoring data, contamination findings, and compliance status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportTitle: str(),
    submissionDate: ts(),
    reviewStatus: str(),
    pageCount: int(),
    isPublicRelease: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldEquipmentAllocation = defineObject({
  apiName: "FieldEquipmentAllocation",
  displayName: "Field Equipment Allocation",
  pluralDisplayName: "Field Equipment Allocations",
  description: "A record tracking the allocation and deployment of environmental monitoring equipment to field stations or assessment sites.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentType: str(),
    allocationDate: ts(),
    quantity: int(),
    deploymentSite: str(),
    isCalibrated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryComplianceRecord = defineObject({
  apiName: "RegulatoryComplianceRecord",
  displayName: "Regulatory Compliance Record",
  pluralDisplayName: "Regulatory Compliance Records",
  description: "A record tracking compliance status against environmental protection regulations and ISCO-08 occupational standards.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regulationCode: str(),
    complianceDate: ts(),
    complianceScore: dbl(),
    violationCount: int(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only immutable record in the itonami audit ledger capturing governance decisions, actor actions, and state transitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryTimestamp: ts(),
    actorIdentity: str(),
    actionType: str(),
    payloadHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStationMonitorsAssessment = defineLink({
  apiName: "stationMonitorsAssessment",
  one: {
    object: objEnvironmentalMonitoringStation,
    metadata: {
      apiName: "contaminationAssessments",
      displayName: "contaminationAssessments",
      pluralDisplayName: "contaminationAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContaminationAssessment,
    metadata: {
      apiName: "monitoringStations",
      displayName: "monitoringStations",
      pluralDisplayName: "monitoringStations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentFeedsReport = defineLink({
  apiName: "assessmentFeedsReport",
  one: {
    object: objContaminationAssessment,
    metadata: {
      apiName: "sourceAssessments",
      displayName: "sourceAssessments",
      pluralDisplayName: "sourceAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnvironmentalReport,
    metadata: {
      apiName: "reports",
      displayName: "reports",
      pluralDisplayName: "reports",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReportVerifiesCompliance = defineLink({
  apiName: "reportVerifiesCompliance",
  one: {
    object: objEnvironmentalReport,
    metadata: {
      apiName: "complianceRecords",
      displayName: "complianceRecords",
      pluralDisplayName: "complianceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryComplianceRecord,
    metadata: {
      apiName: "sourceReports",
      displayName: "sourceReports",
      pluralDisplayName: "sourceReports",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEquipmentDeployedToStation = defineLink({
  apiName: "equipmentDeployedToStation",
  one: {
    object: objFieldEquipmentAllocation,
    metadata: {
      apiName: "deployedAllocations",
      displayName: "deployedAllocations",
      pluralDisplayName: "deployedAllocations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnvironmentalMonitoringStation,
    metadata: {
      apiName: "monitoringStations",
      displayName: "monitoringStations",
      pluralDisplayName: "monitoringStations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerRecordsGovernance = defineLink({
  apiName: "ledgerRecordsGovernance",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governanceEntries",
      displayName: "governanceEntries",
      pluralDisplayName: "governanceEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContaminationAssessment,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAnalyzeMonitoringData = defineCreateObjectAction({
  objectType: objEnvironmentalMonitoringStation,
  apiName: "analyze-monitoring-data",
  displayName: "Analyze Monitoring Data",
  description: "Trigger pipeline analysis over recorded environmental monitoring data from a station to detect anomalies or trends.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stationCode: reqStr(),
    latitude: reqDbl(),
    longitude: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDraftAssessmentReport = defineCreateObjectAction({
  objectType: objEnvironmentalReport,
  apiName: "draft-assessment-report",
  displayName: "Draft Assessment Report",
  description: "Prepare a new environmental assessment report for review based on linked contamination assessments.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportTitle: reqStr(),
    submissionDate: reqTs(),
    reviewStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagContaminationRisk = defineCreateObjectAction({
  objectType: objContaminationAssessment,
  apiName: "flag-contamination-risk",
  displayName: "Flag Contamination Risk",
  description: "Surface a contamination or pollution risk finding on an assessment, always triggering mandatory escalation to the governor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentDate: reqTs(),
    severityLevel: reqStr(),
    contaminantType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRequestFieldEquipment = defineCreateObjectAction({
  objectType: objFieldEquipmentAllocation,
  apiName: "request-field-equipment",
  displayName: "Request Field Equipment",
  description: "Propose monitoring equipment allocation to a field station or assessment site.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equipmentType: reqStr(),
    allocationDate: reqTs(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyComplianceStatus = defineCreateObjectAction({
  objectType: objRegulatoryComplianceRecord,
  apiName: "verify-compliance-status",
  displayName: "Verify Compliance Status",
  description: "Run a compliance verification check against applicable environmental regulations and record the result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    regulationCode: reqStr(),
    complianceDate: reqTs(),
    complianceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-entry",
  displayName: "Seal Audit Entry",
  description: "Mark an audit ledger entry as immutable, preventing further modification and ensuring append-only integrity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryTimestamp: reqTs(),
    actorIdentity: reqStr(),
    actionType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
