import { GptImage26Schema } from "../fork-schemas.js";
import { marketTool, pick } from "./market-tool.js";

export const gptImage26Tool = marketTool({
  name: "gpt_image_2_6",
  description:
    "GPT Image 2.6 Flare (default), Sunburst or Economy: text-to-image or editing with up to 16 images (input_urls), masks and markup, 1K/2K/4K, transparent background, and output as png, jpeg, webp, animated gif or svg.",
  category: "image",
  schema: GptImage26Schema,
  apiType: "gpt-image-2-6",
  build(r) {
    const variant = r.variant ?? "flare";
    const mode = r.input_urls ? "image-to-image" : "text-to-image";
    const input = pick(r, [
      "prompt",
      "input_urls",
      "mask_url",
      "markup",
      "aspect_ratio",
      "resolution",
      "quality",
      "background",
      "output_format",
      "complexity",
      "moderation",
      "output_compression",
      "size",
      "frame_duration_ms",
    ]);
    if (r.frame_count !== undefined)
      input.frame_count =
        variant === "economy" ? String(r.frame_count) : r.frame_count;
    if (r.svg_model) input.svg = { model: r.svg_model };
    return {
      model: `gpt-image-2-6/${variant}-${mode}`,
      input,
      label: `GPT Image 2.6 ${variant} ${mode}`,
      parameters: { mode, variant, output_format: r.output_format ?? "png" },
    };
  },
  hints: {
    prompt: "Required prompt (max 32000; economy 20000)",
    input_urls: "Optional: 1-16 reference images for editing",
    variant: "flare (default), sunburst or economy",
  },
});
