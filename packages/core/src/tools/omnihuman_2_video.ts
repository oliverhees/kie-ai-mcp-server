import { OmniHuman2VideoSchema } from "../fork-schemas.js";
import { marketTool, pick } from "./market-tool.js";

export const omnihuman2VideoTool = marketTool({
  name: "omnihuman_2_video",
  description:
    "OmniHuman 2.0 (ByteDance): animate one portrait or character image with a driving audio (4-300s) into a talking, moving video with lip sync.",
  category: "video",
  schema: OmniHuman2VideoSchema,
  apiType: "omnihuman-2-video",
  build(r) {
    return {
      model: "omnihuman-2-0",
      input: {
        image_urls: [r.image_url],
        ...pick(r, ["audio_url", "prompt", "enable_watermark"]),
      },
      label: "OmniHuman 2.0",
    };
  },
  hints: {
    image_url: "Required: one portrait/character image",
    audio_url: "Required: wav/mp3, 4-300s",
  },
});
