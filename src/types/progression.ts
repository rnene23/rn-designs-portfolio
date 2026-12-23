import type { ProjectImage } from "@/types/project";

/*
 * Design progression model (RN-016, EP-03 Step 6.7). Three artefacts from
 * the same project, exported at the same pixel size and alignment so they
 * can be layered and revealed by the comparison dividers.
 */

export type ProgressionStageId = "information-architecture" | "low-fidelity" | "high-fidelity";

export type ProgressionStage = {
  id: ProgressionStageId;
  /** Visible stage label, e.g. "Information Architecture". */
  label: string;
  /** One sentence on what the stage shows. */
  description: string;
  /** Omit until the approved artefact exists; drawn or placeholder art shows. */
  image?: ProjectImage;
  /** Dark-theme version of the same artefact (same size), if there is one. */
  imageDark?: ProjectImage;
};

export type DesignProgression = {
  title: string;
  description: string;
  /** Optional link back to the project the artefacts come from. */
  project?: { title: string; slug: string; status: "authorized" | "concept" };
  /** Shared artefact aspect ratio as width / height (all three must match). */
  aspectRatio: number;
  /** Initial divider positions in percent of the stage width, ascending. */
  dividers: readonly [number, number];
  stages: readonly [ProgressionStage, ProgressionStage, ProgressionStage];
};
