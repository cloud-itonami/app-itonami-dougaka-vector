import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rasterizeSvgFrames {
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
    frameIndex: {
      displayName: 'FrameIndex';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    heightPx: {
      displayName: 'HeightPx';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    renderedAt: {
      displayName: 'RenderedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    svgContent: {
      displayName: 'SvgContent';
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
    widthPx: {
      displayName: 'WidthPx';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Convert SVG frame content to PNG raster images using resvg for downstream video assembly.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly frameIndex: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly heightPx?: ActionParam.PrimitiveType<'integer'> | null;

    readonly renderedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly svgContent: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly widthPx: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Convert SVG frame content to PNG raster images using resvg for downstream video assembly.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rasterizeSvgFrames.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rasterizeSvgFrames.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Convert SVG frame content to PNG raster images using resvg for downstream video assembly.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} frameIndex
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [heightPx]
 * @param {ActionParam.PrimitiveType<"timestamp">} [renderedAt]
 * @param {ActionParam.PrimitiveType<"string">} svgContent
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} widthPx
 */
export interface rasterizeSvgFrames extends ActionDefinition<rasterizeSvgFrames.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rasterizeSvgFrames';
    description: 'Convert SVG frame content to PNG raster images using resvg for downstream video assembly.';
    displayName: 'Rasterize SVG Frames';
    modifiedEntities: {
      SvgFrame: {
        created: true;
        modified: false;
      };
    };
    parameters: rasterizeSvgFrames.ParamsDefinition;
    rid: 'ri.action.rasterize-svg-frames';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rasterize-svg-frames';

    signatures: rasterizeSvgFrames.Signatures;
  };
  apiName: 'rasterizeSvgFrames';
  type: 'action';
  unsanitizedApiName: 'rasterize-svg-frames';
  osdkMetadata: typeof $osdkMetadata;
}

export const rasterizeSvgFrames: rasterizeSvgFrames = {
  apiName: 'rasterizeSvgFrames',
  type: 'action',
  unsanitizedApiName: 'rasterize-svg-frames',
  osdkMetadata: $osdkMetadata,
};
