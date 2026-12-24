import { KieUpscaleImageSchema } from "../fork-schemas.js";
import { marketTool } from "./market-tool.js";

export const kieUpscaleImageTool = marketTool({
  name: "kie_upscale_image",
  description:
    "Kie Image Upscaler: enlarge an image 2x, 4x or 8x, or enhance it at the same size (1x). Text in the image is preserved. Output up to 67 megapixels.",
  category: "image",
  schema: KieUpscaleImageSchema,
  apiType: "kie-image-upscale",
  build(r) {
    const upscale_factor = r.upscale_factor ?? "2";
    return {
      model: "kie/image-upscale",
      input: { image_url: r.image_url, upscale_factor },
      label: "Kie image upscale",
      parameters: { upscale_factor },
    };
  },
  hints: {
    image_url: "Required: image URL (max 20MB)",
    upscale_factor: 'Optional: "1", "2" (default), "4" or "8"',
  },
});
