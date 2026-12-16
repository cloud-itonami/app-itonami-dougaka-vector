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

export const objStoryboard = defineObject({
  apiName: "Storyboard",
  displayName: "Storyboard",
  pluralDisplayName: "Storyboards",
  description: "LLM-generated EDN storyboard describing the narrative structure, scene sequence, and copy-id references for a vector-animation video.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    topic: str(),
    locale: str(),
    sceneCount: int(),
    isApproved: bool(),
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

export const objSceneGraph = defineObject({
  apiName: "SceneGraph",
  displayName: "Scene Graph",
  pluralDisplayName: "Scene Graphs",
  description: "Deterministic scene-graph representation derived from a storyboard, containing all visual elements, transitions, and timing information.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    renderSeed: int(),
    totalDurationMs: int(),
    frameCount: int(),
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

export const objSvgFrame = defineObject({
  apiName: "SvgFrame",
  displayName: "SVG Frame",
  pluralDisplayName: "SVG Frames",
  description: "Individual vector frame produced by the deterministic SVG renderer, ready for rasterization to PNG.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    frameIndex: int(),
    svgContent: str(),
    rasterized: bool(),
    quantizationLevel: int(),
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

export const objAudioCue = defineObject({
  apiName: "AudioCue",
  displayName: "Audio Cue",
  pluralDisplayName: "Audio Cues",
  description: "Audio event cue (SFX or BGM) linked to a specific point in the timeline, generated from the storyboard's cue specifications.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cueType: str(),
    startMs: int(),
    durationMs: int(),
    source: str(),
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

export const objVideoAssembly = defineObject({
  apiName: "VideoAssembly",
  displayName: "Video Assembly",
  pluralDisplayName: "Video Assemblys",
  description: "Final assembled video artifact combining rasterized frames and audio cues into a publishable MP4 output.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    outputPath: str(),
    resolutionWidth: int(),
    resolutionHeight: int(),
    bitrateKbps: dbl(),
    publishedAt: ts(),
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

export const objThemeToken = defineObject({
  apiName: "ThemeToken",
  displayName: "Theme Token",
  pluralDisplayName: "Theme Tokens",
  description: "Design token defining the visual identity (colors, fonts, spacing) used across all frames, ensuring character-independent theming.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tokenName: str(),
    hexValue: str(),
    isActive: bool(),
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

export const linkStoryboardContainsSceneGraph = defineLink({
  apiName: "storyboardContainsSceneGraph",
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
      apiName: "storyboard",
      displayName: "storyboard",
      pluralDisplayName: "storyboard",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSceneGraphContainsSvgFrame = defineLink({
  apiName: "sceneGraphContainsSvgFrame",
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
      apiName: "sceneGraph",
      displayName: "sceneGraph",
      pluralDisplayName: "sceneGraph",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSceneGraphContainsAudioCue = defineLink({
  apiName: "sceneGraphContainsAudioCue",
  one: {
    object: objSceneGraph,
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
      apiName: "sceneGraph",
      displayName: "sceneGraph",
      pluralDisplayName: "sceneGraph",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVideoAssemblyContainsSvgFrame = defineLink({
  apiName: "videoAssemblyContainsSvgFrame",
  one: {
    object: objVideoAssembly,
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
      apiName: "videoAssembly",
      displayName: "videoAssembly",
      pluralDisplayName: "videoAssembly",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkThemeTokenAppliedToSceneGraph = defineLink({
  apiName: "themeTokenAppliedToSceneGraph",
  one: {
    object: objThemeToken,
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
      apiName: "themeToken",
      displayName: "themeToken",
      pluralDisplayName: "themeToken",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "dougakaVectorAnimationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "dougakaVectorAnimationGovernedRecords",
      displayName: "dougakaVectorAnimationGovernedRecords",
      pluralDisplayName: "dougakaVectorAnimationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStoryboard,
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
  apiName: "dougakaVectorAnimationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "dougakaVectorAnimationDomainItems",
      displayName: "dougakaVectorAnimationDomainItems",
      pluralDisplayName: "dougakaVectorAnimationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStoryboard,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionGenerateStoryboard = defineCreateObjectAction({
  objectType: objStoryboard,
  apiName: "generate-storyboard",
  displayName: "Generate Storyboard",
  description: "Invokes the LLM (murakumo text) to produce a storyboard EDN from a given topic and locale.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    topic: reqStr(),
    locale: reqStr(),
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
  description: "Marks a storyboard as human-reviewed and approved for downstream rendering.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    topic: reqStr(),
    locale: reqStr(),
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
  description: "Compiles an approved storyboard into a deterministic scene graph with frame timing and transitions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    renderSeed: reqInt(),
    totalDurationMs: reqInt(),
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
  description: "Converts SVG frame content to PNG using resvg with configurable color quantization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    frameIndex: reqInt(),
    svgContent: reqStr(),
    rasterized: reqBool(),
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
  description: "Combines rasterized frames and audio cues into a final MP4 via ffmpeg assembly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    outputPath: reqStr(),
    resolutionWidth: reqInt(),
    resolutionHeight: reqInt(),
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
  description: "Publishes the assembled video to the target distribution channel (e.g. YouTube).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    outputPath: reqStr(),
    resolutionWidth: reqInt(),
    resolutionHeight: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
