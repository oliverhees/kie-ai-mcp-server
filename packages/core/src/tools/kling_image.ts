import { KlingImageSchema } from "../fork-schemas.js";
import { marketTool, pick } from "./market-tool.js";

export const klingImageTool = marketTool({
  name: "kling_image",
  description:
    "Kling Image 4.0 (Nov 2026): text-to-image or reference images (@image_1) and subjects (@name), 2k/4k/8k, series of up to 10 coherent images. Set skill to make ONE long image instead: ecommerce product detail page (1-3 product images) or webpage design.",
  category: "image",
  schema: KlingImageSchema,
  apiType: "kling-image",
  build(r) {
    const long = !!r.skill;
    const input = long
      ? pick(r, [
          "prompt",
          "skill",
          "image_urls",
          "length",
          "style_image",
          "subject_image",
          "resolution",
        ])
      : pick(r, [
          "prompt",
          "image_urls",
          "elements",
          "mode",
          "count",
          "aspect_ratio",
          "resolution",
        ]);
    return {
      model: long ? "kling-4-0/long-image" : "kling-4-0/image",
      input,
      label: long ? `Kling 4.0 long image (${r.skill})` : "Kling 4.0 image",
      parameters: long
        ? { skill: r.skill, resolution: r.resolution ?? "2k" }
        : {
            mode: r.mode ?? "default",
            count: r.count ?? 1,
            resolution: r.resolution ?? "2k",
          },
    };
  },
  hints: {
    prompt: "Required prompt; refer to images as @image_1, subjects as @name",
    skill: "Optional: ecommerce or webpage for one long image",
    count: "1-9 images (series mode 2-10)",
  },
});
