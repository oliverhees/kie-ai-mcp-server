import { Kling45VideoSchema, resolveKling45Mode } from "../fork-schemas.js";
import { marketTool, pick } from "./market-tool.js";

export const kling45VideoTool = marketTool({
  name: "kling_4_5_video",
  description:
    "Kling 4.5 Preview: 3-45s video with sound in 480p or 1080p from text or a start frame (optional end frame). draft: true makes a cheaper 480p draft; draft_task_id then renders that draft in 1080p. Set duration, otherwise up to 30 seconds are billed.",
  category: "video",
  schema: Kling45VideoSchema,
  apiType: "kling-4.5-video",
  build(r) {
    const mode = resolveKling45Mode(r);
    return {
      model: `kling-4.5-preview/${mode}`,
      input: pick(r, [
        "draft_task_id",
        "prompt",
        "first_frame_url",
        "last_frame_url",
        "duration",
        "resolution",
        "aspect_ratio",
        "draft",
      ]),
      label: `Kling 4.5 Preview ${mode}`,
      parameters: {
        mode,
        resolution: r.resolution ?? (r.draft ? "480p" : "1080p"),
        ...(mode === "draft-to-video"
          ? {}
          : { duration: r.duration ?? "from prompt, else 30" }),
      },
    };
  },
  hints: {
    prompt: "Required for text-to-video",
    duration: "3-45 seconds; omitted = length in the prompt, else 30",
    draft_task_id: "Finalize a draft in 1080p; takes no other input",
  },
});
