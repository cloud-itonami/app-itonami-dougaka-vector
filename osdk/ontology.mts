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
  description: "Common governed interface for cloud-itonami/app-itonami-dougaka-vector under ADR-2608130100 and ADR-0093.",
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

export const objStoryboard = defineObject({
  apiName: "Storyboard",
  displayName: "Storyboard",
  pluralDisplayName: "Storyboards",
  description: "EDN-structured storyboard artifact produced by LLM generation, containing scene descriptions, copy-ids, and timing cues for the vector animation pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    topic: str(),
    localeMap: str(),
    sceneCount: int(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSceneGraph = defineObject({
  apiName: "SceneGraph",
  displayName: "Scene Graph",
  pluralDisplayName: "Scene Graphs",
  description: "Deterministic scenegraph representation derived from a storyboard, containing pure-function scene definitions for SVG rendering.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceStoryboardId: str(),
    renderLocale: str(),
    frameCount: int(),
    isDeterministic: bool(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSvgFrame = defineObject({
  apiName: "SvgFrame",
  displayName: "SVG Frame",
  pluralDisplayName: "SVG Frames",
  description: "Individual SVG frame artifact produced by the scene graph renderer, ready for rasterization to PNG.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    frameIndex: int(),
    svgContent: str(),
    widthPx: int(),
    heightPx: int(),
    renderedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVideoAssembly = defineObject({
  apiName: "VideoAssembly",
  displayName: "Video Assembly",
  pluralDisplayName: "Video Assemblys",
  description: "Final MP4 video artifact assembled from PNG frames and audio tracks via the ffmpeg assembler pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    outputPath: str(),
    durationSeconds: dbl(),
    resolutionWidth: int(),
    resolutionHeight: int(),
    hasNarration: bool(),
    assembledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAudioCue = defineObject({
  apiName: "AudioCue",
  displayName: "Audio Cue",
  pluralDisplayName: "Audio Cues",
  description: "Audio cue artifact containing SFX or BGM references derived from storyboard timing, used for audio mixing during assembly.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cueType: str(),
    sourceSystem: str(),
    assetRef: str(),
    startFrameIndex: int(),
    durationMs: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objThemeToken = defineObject({
  apiName: "ThemeToken",
  displayName: "Theme Design Token",
  pluralDisplayName: "Theme Design Tokens",
  description: "Design token artifact from theme.cljc defining visual identity (colors, typography, spacing) without raw hex values in templates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tokenName: str(),
    tokenCategory: str(),
    resolvedValue: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStoryboardContainsScene = defineLink({
  apiName: "storyboardContainsScene",
  one: {
    object: objStoryboard,
    metadata: {
      apiName: "sceneGraphs",
      displayName: "sceneGraphs",
      pluralDisplayName: "sceneGraphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSceneGraph,
    metadata: {
      apiName: "sourceStoryboard",
      displayName: "sourceStoryboard",
      pluralDisplayName: "sourceStoryboard",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSceneGraphRendersFrame = defineLink({
  apiName: "sceneGraphRendersFrame",
  one: {
    object: objSceneGraph,
    metadata: {
      apiName: "svgFrames",
      displayName: "svgFrames",
      pluralDisplayName: "svgFrames",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSvgFrame,
    metadata: {
      apiName: "sourceSceneGraph",
      displayName: "sourceSceneGraph",
      pluralDisplayName: "sourceSceneGraph",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFrameFeedsAssembly = defineLink({
  apiName: "frameFeedsAssembly",
  one: {
    object: objSvgFrame,
    metadata: {
      apiName: "videoAssemblies",
      displayName: "videoAssemblies",
      pluralDisplayName: "videoAssemblies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVideoAssembly,
    metadata: {
      apiName: "sourceFrame",
      displayName: "sourceFrame",
      pluralDisplayName: "sourceFrame",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStoryboardDefinesAudioCue = defineLink({
  apiName: "storyboardDefinesAudioCue",
  one: {
    object: objStoryboard,
    metadata: {
      apiName: "audioCues",
      displayName: "audioCues",
      pluralDisplayName: "audioCues",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAudioCue,
    metadata: {
      apiName: "sourceStoryboard",
      displayName: "sourceStoryboard",
      pluralDisplayName: "sourceStoryboard",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkThemeTokenStylesFrame = defineLink({
  apiName: "themeTokenStylesFrame",
  one: {
    object: objThemeToken,
    metadata: {
      apiName: "styledFrames",
      displayName: "styledFrames",
      pluralDisplayName: "styledFrames",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSvgFrame,
    metadata: {
      apiName: "appliedThemeToken",
      displayName: "appliedThemeToken",
      pluralDisplayName: "appliedThemeToken",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionGenerateStoryboard = defineCreateObjectAction({
  objectType: objStoryboard,
  apiName: "generate-storyboard",
  displayName: "Generate Storyboard",
  description: "Invoke the LLM (murakumo text) to produce a new storyboard EDN artifact from a given topic and locale configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    topic: reqStr(),
    localeMap: reqStr(),
    sceneCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveStoryboard = defineCreateObjectAction({
  objectType: objStoryboard,
  apiName: "approve-storyboard",
  displayName: "Approve Storyboard",
  description: "Mark a storyboard as human-reviewed and approved, enabling downstream scene graph generation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    topic: reqStr(),
    localeMap: reqStr(),
    sceneCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderSceneGraph = defineCreateObjectAction({
  objectType: objSceneGraph,
  apiName: "render-scene-graph",
  displayName: "Render Scene Graph",
  description: "Compute a deterministic scene graph from an approved storyboard using the specified render locale.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceStoryboardId: reqStr(),
    renderLocale: reqStr(),
    frameCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRasterizeSvgFrames = defineCreateObjectAction({
  objectType: objSvgFrame,
  apiName: "rasterize-svg-frames",
  displayName: "Rasterize SVG Frames",
  description: "Convert SVG frame content to PNG raster images using resvg for downstream video assembly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    frameIndex: reqInt(),
    svgContent: reqStr(),
    widthPx: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssembleVideo = defineCreateObjectAction({
  objectType: objVideoAssembly,
  apiName: "assemble-video",
  displayName: "Assemble Video",
  description: "Invoke the ffmpeg assembler (ai-gftd-dougaka) to mux PNG frames and audio cues into a final MP4 artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    outputPath: reqStr(),
    durationSeconds: reqDbl(),
    resolutionWidth: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishVideo = defineCreateObjectAction({
  objectType: objVideoAssembly,
  apiName: "publish-video",
  displayName: "Publish Video",
  description: "Publish the assembled video artifact to the target distribution channel (e.g. YouTube via youtube.cljk).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    outputPath: reqStr(),
    durationSeconds: reqDbl(),
    resolutionWidth: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
