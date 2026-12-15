import { resolveSeedAudioMode, SeedAudioSchema } from "../fork-schemas.js";
import { marketTool, pick } from "./market-tool.js";

export const seedAudioTool = marketTool({
  name: "seed_audio",
  description:
    "ByteDance Seed Audio 1.5. Auto mode: prompt only -> text-to-audio (speech with scene sound; quote the exact words), video_url + prompt -> soundtrack for a video, video_url + target_language -> dub the video's speech into 30 languages, audio_url -> split audio into speech, sound effects and music tracks.",
  category: "audio",
  schema: SeedAudioSchema,
  apiType: "seed-audio",
  build(r) {
    const mode = resolveSeedAudioMode(r);
    const keys: Record<typeof mode, string[]> = {
      "text-to-audio": [
        "prompt",
        "reference_audio_urls",
        "reference_image_url",
      ],
      "video-to-audio": ["prompt", "video_url", "reference_audio_urls"],
      "video-dubbing": ["video_url", "target_language"],
      "audio-separation": ["audio_url", "prompt"],
    };
    const input = pick(r, [...keys[mode], "output_format"]);
    input.output_format ??= "mp3";
    return {
      model: `bytedance/seed-audio-1-5-${mode}`,
      input,
      label: `Seed Audio 1.5 ${mode}`,
      parameters: { mode, output_format: input.output_format },
    };
  },
  hints: {
    prompt: 'Quote the exact words to speak, e.g. Man (calm): "Welcome back."',
    video_url: "MP4/MOV, 4-360s, 480p-1080p",
    target_language: "Video dubbing target, e.g. de, en, fr, es-ES",
    audio_url: "MP3/WAV to split into speech, sound effects and music",
  },
});
