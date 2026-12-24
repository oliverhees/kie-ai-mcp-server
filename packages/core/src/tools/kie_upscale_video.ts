import { KieUpscaleVideoSchema } from "../fork-schemas.js";
import { marketTool } from "./market-tool.js";

export const kieUpscaleVideoTool = marketTool({
  name: "kie_upscale_video",
  description:
    "Kie Video Upscaler: bring a video (max 60s, 50MB) to 1080P, 2K or 4K. Ratio, frame rate and audio are kept.",
  category: "video",
  schema: KieUpscaleVideoSchema,
  apiType: "kie-video-upscale",
  build(r) {
    const resolution = r.resolution ?? "2K";
    return {
      model: "video/upscale",
      input: { video_url: r.video_url, resolution },
      label: "Kie video upscale",
      parameters: { resolution },
    };
  },
  hints: {
    video_url: "Required: video URL (MP4/MOV/MKV, max 60s and 50MB)",
    resolution: "Optional: 1080P, 2K (default) or 4K",
  },
});
