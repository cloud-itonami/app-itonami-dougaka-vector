import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateStoryboard {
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    localeMap: {
      displayName: 'LocaleMap';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sceneCount: {
      displayName: 'SceneCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    topic: {
      displayName: 'Topic';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Invoke the LLM (murakumo text) to produce a new storyboard EDN artifact from a given topic and locale configuration.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly localeMap: ActionParam.PrimitiveType<'string'>;

    readonly sceneCount: ActionParam.PrimitiveType<'integer'>;

    readonly topic: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Invoke the LLM (murakumo text) to produce a new storyboard EDN artifact from a given topic and locale configuration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateStoryboard.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateStoryboard.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Invoke the LLM (murakumo text) to produce a new storyboard EDN artifact from a given topic and locale configuration.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} localeMap
 * @param {ActionParam.PrimitiveType<"integer">} sceneCount
 * @param {ActionParam.PrimitiveType<"string">} topic
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateStoryboard extends ActionDefinition<generateStoryboard.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateStoryboard';
    description: 'Invoke the LLM (murakumo text) to produce a new storyboard EDN artifact from a given topic and locale configuration.';
    displayName: 'Generate Storyboard';
    modifiedEntities: {
      Storyboard: {
        created: true;
        modified: false;
      };
    };
    parameters: generateStoryboard.ParamsDefinition;
    rid: 'ri.action.generate-storyboard';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-storyboard';

    signatures: generateStoryboard.Signatures;
  };
  apiName: 'generateStoryboard';
  type: 'action';
  unsanitizedApiName: 'generate-storyboard';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateStoryboard: generateStoryboard = {
  apiName: 'generateStoryboard',
  type: 'action',
  unsanitizedApiName: 'generate-storyboard',
  osdkMetadata: $osdkMetadata,
};
