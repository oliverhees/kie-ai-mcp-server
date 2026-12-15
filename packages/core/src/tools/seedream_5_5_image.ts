import {
  resolveSeedream55Mode,
  Seedream55ImageSchema,
} from "../fork-schemas.js";
import { marketTool, pick } from "./market-tool.js";

export const seedream55ImageTool = marketTool({
  name: "seedream_5_5_image",
  description:
    "ByteDance Seedream 5.5 (Nov 2026): text-to-image up to 3K with transparent background, image-to-image editing with up to 10 images (image_urls), or layer decomposition of one image into transparent PNG layers (image_url).",
  category: "image",
  schema: Seedream55ImageSchema,
  apiType: "seedream-5-5-image",
  build(r) {
    const mode = resolveSeedream55Mode(r);
    const input =
      mode === "layer-decomposition"
        ? pick(r, [
            "image_url",
            "prompt",
            "size",
            "output_format",
            "max_images",
            "text_recognition",
            "nsfw_checker",
          ])
        : pick(r, [
            "prompt",
            "image_urls",
            "aspect_ratio",
            "size",
            "output_format",
            "background",
            "nsfw_checker",
          ]);
    if (mode === "text-to-image") input.aspect_ratio ??= "1:1";
    return {
      model: `seedream/5-5-${mode}`,
      input,
      label: `Seedream 5.5 ${mode}`,
      parameters: {
        mode,
        size: r.size ?? (mode === "layer-decomposition" ? "auto" : "2K"),
      },
    };
  },
  hints: {
    prompt: "Required for generation/editing (5-5000 chars)",
    image_urls: "Editing: 1-10 image URLs",
    image_url: "Layer decomposition: one image URL",
  },
});
