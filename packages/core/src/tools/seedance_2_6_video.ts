import { Seedance26VideoSchema } from "../fork-schemas.js";
import { marketTool, pick } from "./market-tool.js";

export const seedance26VideoTool = marketTool({
  name: "seedance_2_6_video",
  description:
    "ByteDance Seedance 2.6 (up to 4k) or 2.6 Flash (variant: flash, up to 1080p): 4-30s video with audio from text, first/last frame, or references (images, videos, audio), including edit and extend of a reference video.",
  category: "video",
  schema: Seedance26VideoSchema,
  apiType: "seedance-2-6-video",
  build(r) {
    const flash = r.variant === "flash";
    return {
      model: `bytedance/seedance-2-6${flash ? "-flash" : ""}`,
      input: {
        ...pick(r, [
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
        // Kie.ai defaults to 5 seconds, but edit is only accepted with -1.
        ...(r.omni_reference_task_type === "edit" ? { duration: -1 } : {}),
      },
      label: `Seedance 2.6${flash ? " Flash" : ""}`,
      parameters: {
        variant: r.variant ?? "standard",
        resolution: r.resolution ?? "720p",
      },
    };
  },
  hints: {
    prompt: "Prompt (required for text-to-video)",
    first_frame_url: "Frames cannot be combined with reference_* inputs",
    resolution: "720p (default), 1080p, or 4k (standard only)",
  },
});
