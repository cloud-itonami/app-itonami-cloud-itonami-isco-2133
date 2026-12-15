import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace draftAssessmentReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPublicRelease: {
      displayName: 'IsPublicRelease';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pageCount: {
      displayName: 'PageCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    reportTitle: {
      displayName: 'ReportTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewStatus: {
      displayName: 'ReviewStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submissionDate: {
      displayName: 'SubmissionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Prepare a new environmental assessment report for review based on linked contamination assessments.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublicRelease?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pageCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly reportTitle: ActionParam.PrimitiveType<'string'>;

    readonly reviewStatus: ActionParam.PrimitiveType<'string'>;

    readonly submissionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Prepare a new environmental assessment report for review based on linked contamination assessments.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: draftAssessmentReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<draftAssessmentReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Prepare a new environmental assessment report for review based on linked contamination assessments.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublicRelease]
 * @param {ActionParam.PrimitiveType<"integer">} [pageCount]
 * @param {ActionParam.PrimitiveType<"string">} reportTitle
 * @param {ActionParam.PrimitiveType<"string">} reviewStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} submissionDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface draftAssessmentReport extends ActionDefinition<draftAssessmentReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'draftAssessmentReport';
    description: 'Prepare a new environmental assessment report for review based on linked contamination assessments.';
    displayName: 'Draft Assessment Report';
    modifiedEntities: {
      EnvironmentalReport: {
        created: true;
        modified: false;
      };
    };
    parameters: draftAssessmentReport.ParamsDefinition;
    rid: 'ri.action.draft-assessment-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'draft-assessment-report';

    signatures: draftAssessmentReport.Signatures;
  };
  apiName: 'draftAssessmentReport';
  type: 'action';
  unsanitizedApiName: 'draft-assessment-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const draftAssessmentReport: draftAssessmentReport = {
  apiName: 'draftAssessmentReport',
  type: 'action',
  unsanitizedApiName: 'draft-assessment-report',
  osdkMetadata: $osdkMetadata,
};
