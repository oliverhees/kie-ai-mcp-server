import {
  NanoBanana3ImageSchema,
  resolveNanoBanana3Mode,
} from "../fork-schemas.js";
import { marketTool, pick } from "./market-tool.js";

const MODELS = {
  generate: "nano-banana-3",
  upscale: "nano-banana-3-upscale",
  segment: "nano-banana-3-segment",
  layers: "nano-banana-3-layer-decomposition",
} as const;

const KEYS = {
  generate: [
    "prompt",
    "image_input",
    "aspect_ratio",
    "resolution",
    "background",
    "video_url",
    "mask_url",
    "output_format",
  ],
  upscale: ["image_url", "resolution", "output_format"],
  segment: [
    "image_url",
    "objects",
    "marked_image_url",
    "placement",
    "resolution",
    "prompt",
  ],
  layers: [
    "image_url",
    "prompt",
    "resolution",
    "aspect_ratio",
    "num_layers",
    "layer_prompts",
  ],
};

export const nanoBanana3ImageTool = marketTool({
  name: "nano_banana_3_image",
  description:
    "Google Nano Banana 3 (Dec 2026): generate or edit images up to 8K (up to 14 references, masks, transparent background, video as context), plus upscale (2K-8K), segment (cut out objects as transparent PNGs) and layers (split an image into transparent layers). Mode is auto-detected or set with mode.",
  category: "image",
  schema: NanoBanana3ImageSchema,
  apiType: "nano-banana-3-image",
  build(r) {
    const mode = resolveNanoBanana3Mode(r);
    return {
      model: MODELS[mode],
      input: pick(r, KEYS[mode]),
      label: `Nano Banana 3 ${mode}`,
      parameters: {
        mode,
        resolution: r.resolution ?? (mode === "upscale" ? "2K" : "1K"),
      },
    };
  },
  hints: {
    prompt: "generate: required prompt (max 20000 chars)",
    image_url: "upscale/segment/layers: one source image URL",
    objects: "segment: list of objects to cut out",
  },
});
