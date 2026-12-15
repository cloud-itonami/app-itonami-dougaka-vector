import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishVideo {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assembledAt: {
      displayName: 'AssembledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationSeconds: {
      displayName: 'DurationSeconds';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    hasNarration: {
      displayName: 'HasNarration';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    outputPath: {
      displayName: 'OutputPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    resolutionHeight: {
      displayName: 'ResolutionHeight';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    resolutionWidth: {
      displayName: 'ResolutionWidth';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Publish the assembled video artifact to the target distribution channel (e.g. YouTube via youtube.cljk).
   */
  export interface Params {
    readonly assembledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationSeconds: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasNarration?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly outputPath: ActionParam.PrimitiveType<'string'>;

    readonly resolutionHeight?: ActionParam.PrimitiveType<'integer'> | null;

    readonly resolutionWidth: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publish the assembled video artifact to the target distribution channel (e.g. YouTube via youtube.cljk).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishVideo.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishVideo.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publish the assembled video artifact to the target distribution channel (e.g. YouTube via youtube.cljk).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assembledAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} durationSeconds
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasNarration]
 * @param {ActionParam.PrimitiveType<"string">} outputPath
 * @param {ActionParam.PrimitiveType<"integer">} [resolutionHeight]
 * @param {ActionParam.PrimitiveType<"integer">} resolutionWidth
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishVideo extends ActionDefinition<publishVideo.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishVideo';
    description: 'Publish the assembled video artifact to the target distribution channel (e.g. YouTube via youtube.cljk).';
    displayName: 'Publish Video';
    modifiedEntities: {
      VideoAssembly: {
        created: true;
        modified: false;
      };
    };
    parameters: publishVideo.ParamsDefinition;
    rid: 'ri.action.publish-video';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-video';

    signatures: publishVideo.Signatures;
  };
  apiName: 'publishVideo';
  type: 'action';
  unsanitizedApiName: 'publish-video';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishVideo: publishVideo = {
  apiName: 'publishVideo',
  type: 'action',
  unsanitizedApiName: 'publish-video',
  osdkMetadata: $osdkMetadata,
};
