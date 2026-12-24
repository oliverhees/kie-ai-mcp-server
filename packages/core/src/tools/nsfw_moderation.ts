import { NsfwModerationSchema } from "../fork-schemas.js";
import { marketTool, pick } from "./market-tool.js";

export const nsfwModerationTool = marketTool({
  name: "nsfw_moderation",
  description:
    "Check a text, one image, or both for sexual content and get a pass or block verdict (scene: adult, social or strict). The verdict is in the task result (resultObject), there is no result file.",
  category: "image",
  schema: NsfwModerationSchema,
  apiType: "nsfw-moderation",
  build(r) {
    return {
      model: "kie/nsfw-moderation",
      input: pick(r, ["text", "image_url", "scene"]),
      label: "NSFW moderation",
      parameters: { scene: r.scene ?? "social" },
    };
  },
  hints: {
    text: "Text to check (max 12000 chars); text, image_url or both",
    image_url: "One image URL (max 20MB)",
  },
});
