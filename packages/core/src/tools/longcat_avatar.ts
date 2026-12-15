import { LongcatAvatarSchema } from "../fork-schemas.js";
import { marketTool, pick } from "./market-tool.js";

export const longcatAvatarTool = marketTool({
  name: "longcat_avatar",
  description:
    "LongCat Avatar 1.6: a talking-head video from one image and a speech audio (1-180s, lip sync), 480p or 720p.",
  category: "video",
  schema: LongcatAvatarSchema,
  apiType: "longcat-avatar-video",
  build(r) {
    return {
      model: "longcat/avatar-1-6",
      input: pick(r, [
        "image_url",
        "audio_url",
        "prompt",
        "resolution",
        "seed",
        "nsfw_checker",
      ]),
      label: "LongCat Avatar 1.6",
      parameters: { resolution: r.resolution ?? "720p" },
    };
  },
  hints: {
    image_url: "Required: image with one speaking subject",
    audio_url: "Required: speech audio, 1-180s",
  },
});
