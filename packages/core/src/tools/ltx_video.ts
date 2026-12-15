import { LtxVideoSchema, resolveLtxMode } from "../fork-schemas.js";
import { marketTool, pick } from "./market-tool.js";

export const ltxVideoTool = marketTool({
  name: "ltx_video",
  description:
    "LTX 2.5 video with sound: text-to-video, image-to-video (image_url) or, with the fast tier, audio-to-video (audio_url drives the video, e.g. a talking portrait). Fast: 6-20s, up to 1440p. Pro: 6-10s, 720p/1080p.",
  category: "video",
  schema: LtxVideoSchema,
  apiType: "ltx-video",
  build(r) {
    const tier = r.tier ?? "fast";
    const mode = resolveLtxMode(r);
    return {
      model: `ltx/2-5-${tier}-${mode}`,
      input: pick(r, [
        "prompt",
        "image_url",
        "audio_url",
        "resolution",
        "fps",
        "duration",
        "aspect_ratio",
        "seed",
      ]),
      label: `LTX 2.5 ${tier} ${mode}`,
      parameters: { mode, tier, resolution: r.resolution ?? "1080p" },
    };
  },
  hints: {
    prompt: "Required prompt (max 5000 chars); quoted text is spoken",
    duration: "6-20s in steps of 2 (pro 6/8/10); audio-to-video 2-20",
    audio_url: "Fast tier only: audio-to-video",
  },
});
