import { GrokImagineVideoSchema } from "../fork-schemas.js";
import { marketTool, pick } from "./market-tool.js";

export const grokImagineVideoTool = marketTool({
  name: "grok_imagine_video",
  description:
    "Grok Imagine Video 1.5 Preview: animate an image (image_url, @image1) with first/last frame, seamless loop or up to 4 keyframes, 1-15s, up to 1080p, with audio. With task_id it extends a finished grok_imagine video by 6 or 10 seconds instead.",
  category: "video",
  schema: GrokImagineVideoSchema,
  apiType: "grok-imagine-video",
  build(r) {
    if (r.task_id) {
      return {
        model: "grok-imagine/extend",
        input: {
          task_id: r.task_id,
          prompt: r.prompt,
          extend_at: r.extend_at ?? 2,
          extend_times: String(r.extend_times ?? 6),
        },
        label: "Grok Imagine video extend",
        parameters: { mode: "extend" },
      };
    }
    return {
      model: "grok-imagine-video-1-5-preview",
      input: {
        image_urls: [r.image_url],
        ...pick(r, [
          "prompt",
          "aspect_ratio",
          "resolution",
          "duration",
          "first_frame_url",
          "last_frame_url",
          "loop_url",
          "keyframes",
          "enable_audio",
          "nsfw_checker",
        ]),
      },
      label: "Grok Imagine Video 1.5 Preview",
      parameters: {
        mode: "generate",
        resolution: r.resolution ?? "480p",
        duration: r.duration ?? 8,
      },
    };
  },
  hints: {
    image_url: "Required for 1.5 Preview: source image URL",
    task_id: "Extend: a finished grok_imagine text/image-to-video task_id",
  },
});
