import { MinimaxH3ImageSchema } from "../fork-schemas.js";
import { marketTool, pick } from "./market-tool.js";

export const minimaxH3ImageTool = marketTool({
  name: "minimax_h3_image",
  description:
    "MiniMax H3 Image: text-to-image or editing with up to 16 images (image_urls, refer to them as <Picture 1>), 1K/2K/4K presets or exact width/height, optional prompt expansion.",
  category: "image",
  schema: MinimaxH3ImageSchema,
  apiType: "minimax-h3-image",
  build(r) {
    const mode = r.image_urls ? "image-edit" : "text-to-image";
    return {
      model: `minimax-h3/${mode}`,
      input: pick(r, [
        "prompt",
        "image_urls",
        "aspect_ratio",
        "resolution",
        "width",
        "height",
        "seed",
        "expand_prompt",
        "output_format",
      ]),
      label: `MiniMax H3 ${mode}`,
      parameters: {
        mode,
        resolution: r.resolution ?? (r.width ? "custom" : "2K"),
      },
    };
  },
  hints: {
    prompt: "Required prompt (max 5000 chars)",
    image_urls: "Optional: 1-16 images for editing",
    width:
      "Custom size: width and height together, not with resolution/aspect_ratio",
  },
});
