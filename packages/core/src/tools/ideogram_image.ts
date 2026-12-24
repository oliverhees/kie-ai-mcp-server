import { IdeogramImageSchema } from "../fork-schemas.js";
import { marketTool, pick } from "./market-tool.js";

export const ideogramImageTool = marketTool({
  name: "ideogram_image",
  description:
    "Ideogram 4.6 Dev: text-to-image with strong lettering, or editing of image_url by instruction with up to 4 reference images. Presets or exact sizes up to 4096x4096.",
  category: "image",
  schema: IdeogramImageSchema,
  apiType: "ideogram-4-6-image",
  build(r) {
    const mode = r.image_url ? "edit" : "text-to-image";
    const image_size =
      r.width && r.height
        ? { width: r.width, height: r.height }
        : (r.image_size ?? "auto");
    return {
      model: `ideogram/v4-6-dev-${mode}`,
      input: {
        ...pick(r, [
          "prompt",
          "image_url",
          "reference_image_urls",
          "enable_prompt_expansion",
          "seed",
        ]),
        image_size,
      },
      label: `Ideogram 4.6 Dev ${mode}`,
      parameters: { mode, image_size },
    };
  },
  hints: {
    prompt: "Required: description or editing instruction (max 5000 chars)",
    image_url: "Image to edit; omit for text-to-image",
    width: "Custom size: width and height, 256-4096, multiples of 32",
  },
});
