export const REPO_FULL_NAME = "cloud-itonami/app-itonami-dougaka-vector" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-dougaka-vector-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.dougakavectoranimation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiDougakaVector" as const;
export const ONTOLOGY_DISPLAY_NAME = "Dougaka Vector Animation Pipeline" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a language- and character-independent vector-animation video workflow that transforms storyboards into deterministic SVG frame sequences and final MP4 output." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/dougaka-vector-animation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Storyboard": "entityId",
  "SceneGraph": "entityId",
  "SvgFrame": "entityId",
  "VideoAssembly": "entityId",
  "AudioCue": "entityId",
  "ThemeToken": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "generate-storyboard": {
    "objectType": "Storyboard",
    "primaryKey": "entityId"
  },
  "approve-storyboard": {
    "objectType": "Storyboard",
    "primaryKey": "entityId"
  },
  "render-scene-graph": {
    "objectType": "SceneGraph",
    "primaryKey": "entityId"
  },
  "rasterize-svg-frames": {
    "objectType": "SvgFrame",
    "primaryKey": "entityId"
  },
  "assemble-video": {
    "objectType": "VideoAssembly",
    "primaryKey": "entityId"
  },
  "publish-video": {
    "objectType": "VideoAssembly",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
