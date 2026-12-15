import { HappywanVideoSchema } from "../fork-schemas.js";
import { marketTool, pick } from "./market-tool.js";

export const happywanVideoTool = marketTool({
  name: "happywan_video",
  description:
    "HappyWan video (standard or prime tier): text-to-video, first/last frame, or multimodal references (up to 50 images, 10 videos, 10 audios) with edit and extend of reference videos. 2-45s, up to 1080P, audio on by default.",
  category: "video",
  schema: HappywanVideoSchema,
  apiType: "happywan-video",
  build(r) {
    const tier = r.tier ?? "standard";
    return {
      model: tier === "prime" ? "happywan/video-prime" : "happywan/video",
      input: pick(r, [
        "prompt",
        "first_frame_url",
        "last_frame_url",
        "reference_image_urls",
        "reference_video_urls",
        "reference_audio_urls",
        "reference_task_type",
        "resolution",
        "aspect_ratio",
        "duration",
        "audio",
        "output_format",
        "return_last_frame",
        "nsfw_checker",
      ]),
      label: `HappyWan ${tier}`,
      parameters: { tier, resolution: r.resolution ?? "1080P" },
    };
  },
  hints: {
    prompt: "Prompt; refer to media as Image1, Video1, Audio1",
    first_frame_url: "Frames cannot be combined with reference_* inputs",
  },
});
