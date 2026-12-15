import { GeminiOmniFlashSchema } from "../fork-schemas.js";
import { marketTool, pick } from "./market-tool.js";

export const geminiOmniFlashVideoTool = marketTool({
  name: "gemini_omni_flash_video",
  description:
    "Google Gemini Omni Flash 1.2 video: text or reference images/characters (3-15s), first/last frame, or edit a video (video_url), 360p-4k. With task_id it extends a finished Gemini Omni Flash 1.2 video by 3-10s.",
  category: "video",
  schema: GeminiOmniFlashSchema,
  apiType: "gemini-omni-flash-video",
  build(r) {
    if (r.task_id) {
      return {
        model: "google/gemini-omni-flash-1-2-extend",
        input: {
          duration: 5,
          ...pick(r, ["task_id", "prompt", "duration", "image_urls"]),
        },
        label: "Gemini Omni Flash 1.2 extend",
        parameters: { mode: "extend" },
      };
    }
    const input = pick(r, [
      "prompt",
      "duration",
      "aspect_ratio",
      "resolution",
      "seeds",
      "image_urls",
      "character_ids",
      "first_frame_url",
      "last_frame_url",
    ]);
    if (r.video_url) input.video_list = [r.video_url];
    else input.duration ??= 8;
    return {
      model: "google/gemini-omni-flash-1-2",
      input,
      label: "Gemini Omni Flash 1.2",
      parameters: {
        mode: r.video_url ? "video-edit" : "generate",
        resolution: r.resolution ?? "720p",
      },
    };
  },
  hints: {
    prompt: "Required prompt",
    duration: "3-15s (first+last frame 3-10, extend 3-10); not with video_url",
    task_id: "Extend: a finished gemini_omni_flash_video task_id",
  },
});
