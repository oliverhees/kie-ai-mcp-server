import { MuseVideoSchema, resolveMuseVideoMode } from "../fork-schemas.js";
import { marketTool, pick } from "./market-tool.js";

export const museVideoTool = marketTool({
  name: "muse_video",
  description:
    "Muse Video 2.0: 720p video with sound (4-30s) from text, from references (up to 20 images, 5 videos, 5 audios, mentioned as @Image1 / @Video1 / @Audio1), or as the continuation of a previous shot. Usually takes 1-7 minutes.",
  category: "video",
  schema: MuseVideoSchema,
  apiType: "muse-video",
  build(r) {
    return {
      model: "muse/video-2-0",
      input: pick(r, [
        "prompt",
        "reference_images",
        "reference_videos",
        "reference_audios",
        "previous_video",
        "ratio",
        "duration",
        "nsfw_checker",
      ]),
      label: "Muse Video 2.0",
      parameters: {
        mode: resolveMuseVideoMode(r),
        ratio: r.ratio ?? "16:9",
        duration: r.duration ?? "about 10",
      },
    };
  },
  hints: {
    prompt: "Required; mention media as @Image1, @Video1, @Audio1",
    reference_images:
      'Image-to-video: one image + "use @Image1 as first frame"',
    previous_video: "Continue a shot; describe only what happens next",
    duration: "4-30 seconds, or -1 (model picks)",
  },
});
