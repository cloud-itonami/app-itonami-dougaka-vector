<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-dougaka-vector — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-dougaka-vector-v1`
- **Display Name**: Dougaka Vector Animation Pipeline
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `dougakaVectorAnimationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `dougakaVectorAnimationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Storyboard` (PK: `entityId`) — LLM-generated EDN storyboard describing the narrative structure, scene sequence, and copy-id references for a vector-animation video.
- `SceneGraph` (PK: `entityId`) — Deterministic scene-graph representation derived from a storyboard, containing all visual elements, transitions, and timing information.
- `SvgFrame` (PK: `entityId`) — Individual vector frame produced by the deterministic SVG renderer, ready for rasterization to PNG.
- `AudioCue` (PK: `entityId`) — Audio event cue (SFX or BGM) linked to a specific point in the timeline, generated from the storyboard's cue specifications.
- `VideoAssembly` (PK: `entityId`) — Final assembled video artifact combining rasterized frames and audio cues into a publishable MP4 output.
- `ThemeToken` (PK: `entityId`) — Design token defining the visual identity (colors, fonts, spacing) used across all frames, ensuring character-independent theming.
