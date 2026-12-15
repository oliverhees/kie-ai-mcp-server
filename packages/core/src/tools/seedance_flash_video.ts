import { SeedanceFlashVideoSchema } from "../fork-schemas.js";
import { marketTool, pick } from "./market-tool.js";

export const seedanceFlashVideoTool = marketTool({
  name: "seedance_flash_video",
  description:
    "ByteDance Seedance 2.5 Flash: fast, cheaper video (480p/720p, 4-30s, audio) from text, first/last frame or references (images, videos, audio; edit/extend). With draft_task_id it instead renders a Seedance 2.5 draft (from bytedance_seedance_video) in final 1080p or 4k.",
  category: "video",
  schema: SeedanceFlashVideoSchema,
  apiType: "seedance-flash-video",
  build(r) {
    if (r.draft_task_id) {
      return {
        model: "bytedance/seedance-2-5-draft",
        input: {
          resolution: r.resolution ?? "1080p",
          ...pick(r, [
            "draft_task_id",
            "output_format",
            "return_last_frame",
            "nsfw_checker",
          ]),
        },
        label: "Seedance 2.5 draft finalize",
        parameters: {
          mode: "draft-finalize",
          resolution: r.resolution ?? "1080p",
        },
      };
    }
    return {
      model: "bytedance/seedance-2-5-flash",
      input: pick(r, [
        "prompt",
        "first_frame_url",
        "last_frame_url",
        "reference_image_urls",
        "reference_video_urls",
        "reference_audio_urls",
        "omni_reference_task_type",
        "generate_audio",
        "resolution",
        "aspect_ratio",
        "duration",
        "output_format",
        "return_last_frame",
        "web_search",
        "nsfw_checker",
      ]),
      label: "Seedance 2.5 Flash",
      parameters: { mode: "generate", resolution: r.resolution ?? "720p" },
    };
  },
  hints: {
    prompt: "Prompt (required for text-to-video)",
    draft_task_id: "Finalize a Seedance 2.5 draft in 1080p or 4k",
  },
});
