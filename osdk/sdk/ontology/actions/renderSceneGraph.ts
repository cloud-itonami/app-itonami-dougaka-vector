import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renderSceneGraph {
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
    frameCount: {
      displayName: 'FrameCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDeterministic: {
      displayName: 'IsDeterministic';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    renderLocale: {
      displayName: 'RenderLocale';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceStoryboardId: {
      displayName: 'SourceStoryboardId';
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
   * Compute a deterministic scene graph from an approved storyboard using the specified render locale.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly frameCount: ActionParam.PrimitiveType<'integer'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeterministic?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly renderLocale: ActionParam.PrimitiveType<'string'>;

    readonly sourceStoryboardId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compute a deterministic scene graph from an approved storyboard using the specified render locale.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renderSceneGraph.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renderSceneGraph.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Compute a deterministic scene graph from an approved storyboard using the specified render locale.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} frameCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeterministic]
 * @param {ActionParam.PrimitiveType<"string">} renderLocale
 * @param {ActionParam.PrimitiveType<"string">} sourceStoryboardId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renderSceneGraph extends ActionDefinition<renderSceneGraph.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renderSceneGraph';
    description: 'Compute a deterministic scene graph from an approved storyboard using the specified render locale.';
    displayName: 'Render Scene Graph';
    modifiedEntities: {
      SceneGraph: {
        created: true;
        modified: false;
      };
    };
    parameters: renderSceneGraph.ParamsDefinition;
    rid: 'ri.action.render-scene-graph';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'render-scene-graph';

    signatures: renderSceneGraph.Signatures;
  };
  apiName: 'renderSceneGraph';
  type: 'action';
  unsanitizedApiName: 'render-scene-graph';
  osdkMetadata: typeof $osdkMetadata;
}

export const renderSceneGraph: renderSceneGraph = {
  apiName: 'renderSceneGraph',
  type: 'action',
  unsanitizedApiName: 'render-scene-graph',
  osdkMetadata: $osdkMetadata,
};
