export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2133" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-213-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.envproisco2133" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2133" as const;
export const ONTOLOGY_DISPLAY_NAME = "Environmental Protection Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for environmental monitoring, contamination assessment, and regulatory compliance operations governed by the itonami actor pattern with append-only audit ledger." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/envpro-isco-2133-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EnvironmentalMonitoringStation": "entityId",
  "ContaminationAssessment": "entityId",
  "EnvironmentalReport": "entityId",
  "FieldEquipmentAllocation": "entityId",
  "RegulatoryComplianceRecord": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "analyze-monitoring-data": {
    "objectType": "EnvironmentalMonitoringStation",
    "primaryKey": "entityId"
  },
  "draft-assessment-report": {
    "objectType": "EnvironmentalReport",
    "primaryKey": "entityId"
  },
  "flag-contamination-risk": {
    "objectType": "ContaminationAssessment",
    "primaryKey": "entityId"
  },
  "request-field-equipment": {
    "objectType": "FieldEquipmentAllocation",
    "primaryKey": "entityId"
  },
  "verify-compliance-status": {
    "objectType": "RegulatoryComplianceRecord",
    "primaryKey": "entityId"
  },
  "seal-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
