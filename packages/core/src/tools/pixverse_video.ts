import { PixverseVideoSchema } from "../types.js";
import { marketTool, pick } from "./market-tool.js";

export function resolvePixverseMode(args: {
  image_url?: unknown;
  image_references?: unknown;
  video_references?: unknown;
  audio_references?: unknown;
}): "text-to-video" | "image-to-video" | "reference-to-video" {
  if (args.image_references || args.video_references || args.audio_references)
    return "reference-to-video";
  return args.image_url ? "image-to-video" : "text-to-video";
}

export const pixverseVideoTool = marketTool({
  name: "pixverse_video",
  description:
    "Generate videos with PixVerse V7 (default; 3-60s, up to 2K) or V6 Max (version: v6-max): text-to-video, image-to-video (one start image) or, with V7, reference-to-video (Fusion: up to 30 images, 5 videos, 5 audios called @ref_name). Optional native audio.",
  category: "video",
  schema: PixverseVideoSchema,
  apiType: "pixverse-video",
  build(r) {
    const version = r.version ?? "v7";
    const mode = resolvePixverseMode(r);
    const input: Record<string, unknown> = {
      prompt: r.prompt,
      quality: r.quality ?? "720p",
      duration: r.duration ?? 5,
      generate_audio_switch: r.generate_audio ?? false,
    };
    if (mode === "image-to-video") input.image_urls = [r.image_url];
    else input.aspect_ratio = r.aspect_ratio ?? "16:9";
    if (mode === "reference-to-video")
      Object.assign(
        input,
        pick(r, ["image_references", "video_references", "audio_references"]),
      );
    if (r.seed !== undefined) input.seed = r.seed;
    const prefix = version === "v7" ? "pixverse-v7" : "pixverse-v6-max";
    return {
      model: `${prefix}/${mode}`,
      input,
      label: `PixVerse ${version === "v7" ? "V7" : "V6 Max"} ${mode}`,
      parameters: {
        mode,
        version,
        quality: input.quality,
        duration: input.duration,
      },
    };
  },
  hints: {
    prompt: "Required: prompt (v7 max 20000, v6-max max 5000 chars)",
    image_url: "Optional: start image URL for image-to-video",
    duration: "Optional: v7 3-60s, v6-max 1-15s (default 5)",
    image_references:
      "v7 reference mode: [{image_url, ref_name}], call as @ref_name",
  },
});
