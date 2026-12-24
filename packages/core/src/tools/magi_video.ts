import { MagiVideoSchema, resolveMagiMode } from "../fork-schemas.js";
import { marketTool, pick } from "./market-tool.js";

export const magiVideoTool = marketTool({
  name: "magi_video",
  description:
    "MAGI-2: 1080p video with synchronized dialogue, effects and ambience (4-30s) from text, a first/last frame, or references (10 images, 5 videos, 5 audios). Mode is auto-detected.",
  category: "video",
  schema: MagiVideoSchema,
  apiType: "magi-2-video",
  build(r) {
    const mode = resolveMagiMode(r);
    return {
      model: `magi-2/${mode}`,
      input: pick(r, [
        "prompt",
        "first_frame_url",
        "last_frame_url",
        "reference_image_urls",
        "reference_video_urls",
        "reference_audio_urls",
        "duration",
        "aspect_ratio",
        "generate_audio",
        "seed",
      ]),
      label: `MAGI-2 ${mode}`,
      parameters: { mode, duration: r.duration ?? 5, resolution: "1080p" },
    };
  },
  hints: {
    prompt: "Required: action, camera and sound; dialogue in quotes",
    first_frame_url: "Not combinable with reference_* or aspect_ratio",
  },
});
