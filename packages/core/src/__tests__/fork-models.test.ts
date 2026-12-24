import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, expect, jest, test } from "@jest/globals";
import { TaskDatabase } from "../database.js";
import { prepareGenerationPlan } from "../generation-plan.js";
import { KieAiClient } from "../kie-ai-client.js";
import { getTool, TOOL_REGISTRY } from "../tools/index.js";
import type { ToolContext } from "../tools/types.js";

// Fork (oliverhees) models. Request shapes follow docs.kie.ai/market (2026-11-04, 2026-12-15, 2026-12-24).

const image = "https://example.com/image.png";
const image2 = "https://example.com/image2.png";
const video = "https://example.com/video.mp4";
const callback = "https://example.com/callback";
const prompt = "A samurai walks through neon rain";
let directory: string;
let ctx: ToolContext;

beforeEach(() => {
  directory = mkdtempSync(join(tmpdir(), "kie-fork-models-"));
  ctx = {
    db: new TaskDatabase(join(directory, "tasks.db")),
    client: new KieAiClient({
      apiKey: "test-key",
      baseUrl: "https://provider.example/api/v1",
      timeout: 1000,
      callbackUrlFallback: callback,
    }),
    approvalContext: "test",
    getTool,
    getCallbackUrl: (url) => url ?? callback,
    formatError: (_name, error) => ({
      content: [
        {
          type: "text",
          text: JSON.stringify({ success: false, error: String(error) }),
        },
      ],
      isError: true,
    }),
  };
});

afterEach(() => {
  jest.restoreAllMocks();
  rmSync(directory, { recursive: true, force: true });
});

interface Route {
  tool: string;
  args: Record<string, unknown>;
  model: string;
  apiType: string;
  input: Record<string, unknown>;
  absent?: string[];
}

const routes: Route[] = [
  {
    tool: "kling_omni_video",
    args: { prompt },
    model: "kling-3.0-omni/text-to-video",
    apiType: "kling-3.0-omni-video",
    input: {
      prompt,
      duration: 5,
      audio: false,
      aspect_ratio: "16:9",
      resolution: "720p",
    },
  },
  {
    tool: "kling_omni_video",
    args: { prompt, image_urls: [image, image2], audio: true },
    model: "kling-3.0-omni/image-to-video",
    apiType: "kling-3.0-omni-video",
    input: { image_urls: [image, image2], aspect_ratio: "auto", audio: true },
  },
  {
    tool: "kling_omni_video",
    args: { prompt, video_urls: [video], audio: true, aspect_ratio: "16:9" },
    model: "kling-3.0-omni/reference-to-video",
    apiType: "kling-3.0-omni-video",
    input: { video_urls: [video], aspect_ratio: "auto", audio: false },
    absent: ["duration"],
  },
  {
    tool: "kling_omni_video",
    args: {
      prompt: "@hero fights in the rain",
      elements: [
        {
          name: "hero",
          description: "the user",
          element_input_urls: [image, image2],
        },
      ],
    },
    model: "kling-3.0-omni/reference-to-video",
    apiType: "kling-3.0-omni-video",
    input: { aspect_ratio: "16:9", duration: 5 },
  },
  {
    tool: "kling_omni_video",
    args: { prompt, mode: "transformation", video_urls: [video] },
    model: "kling-3.0-omni/transformation",
    apiType: "kling-3.0-omni-video",
    input: { video_urls: [video], aspect_ratio: "auto", audio: false },
    absent: ["duration"],
  },
  {
    tool: "kling_4_video",
    args: { prompt: "@image_1 dances", image_urls: [image], duration: 20 },
    model: "kling-4.0/reference-to-video",
    apiType: "kling-4.0-video",
    input: { image_urls: [image], duration: 20, resolution: "720p" },
  },
  {
    tool: "kling_4_video",
    args: { prompt, first_frame_url: image, last_frame_url: image2 },
    model: "kling-4.0/keyframe-to-video",
    apiType: "kling-4.0-video",
    input: { first_frame_url: image, last_frame_url: image2 },
    absent: ["image_urls"],
  },
  {
    tool: "pixverse_video",
    args: { prompt },
    model: "pixverse-v7/text-to-video",
    apiType: "pixverse-video",
    input: {
      prompt,
      aspect_ratio: "16:9",
      quality: "720p",
      duration: 5,
      generate_audio_switch: false,
    },
  },
  {
    tool: "pixverse_video",
    args: {
      prompt,
      image_url: image,
      generate_audio: true,
      version: "v6-max",
      seed: 7,
    },
    model: "pixverse-v6-max/image-to-video",
    apiType: "pixverse-video",
    input: { image_urls: [image], generate_audio_switch: true, seed: 7 },
    absent: ["aspect_ratio"],
  },
  // 2026-12 round
  {
    tool: "pixverse_video",
    args: {
      prompt,
      image_references: [{ image_url: image, ref_name: "hero" }],
      aspect_ratio: "auto",
      duration: 30,
    },
    model: "pixverse-v7/reference-to-video",
    apiType: "pixverse-video",
    input: {
      image_references: [{ image_url: image, ref_name: "hero" }],
      aspect_ratio: "auto",
      duration: 30,
    },
    absent: ["image_urls", "seed"],
  },
  {
    tool: "kling_4_video",
    args: {
      prompt,
      variant: "flash",
      first_frame_url: image,
      aspect_ratio: "4:3",
    },
    model: "kling-4.0/flash-keyframe-to-video",
    apiType: "kling-4.0-video",
    input: { prompt, first_frame_url: image, aspect_ratio: "4:3" },
  },
  {
    tool: "kling_4_video",
    args: { prompt, variant: "flash", video_urls: [video] },
    model: "kling-4.0/flash-reference-to-video",
    apiType: "kling-4.0-video",
    input: { prompt, video_urls: [video] },
    absent: ["variant"],
  },
  {
    tool: "nano_banana_3_image",
    args: {
      prompt,
      image_input: [image],
      resolution: "4K",
      background: "transparent",
    },
    model: "nano-banana-3",
    apiType: "nano-banana-3-image",
    input: {
      prompt,
      image_input: [image],
      resolution: "4K",
      background: "transparent",
    },
    absent: ["image_url"],
  },
  {
    tool: "nano_banana_3_image",
    args: { mode: "upscale", image_url: image, resolution: "8K" },
    model: "nano-banana-3-upscale",
    apiType: "nano-banana-3-image",
    input: { image_url: image, resolution: "8K" },
    absent: ["mode", "prompt"],
  },
  {
    tool: "nano_banana_3_image",
    args: { image_url: image, objects: ["the red car"] },
    model: "nano-banana-3-segment",
    apiType: "nano-banana-3-image",
    input: { image_url: image, objects: ["the red car"] },
  },
  {
    tool: "nano_banana_3_image",
    args: { image_url: image, num_layers: 4 },
    model: "nano-banana-3-layer-decomposition",
    apiType: "nano-banana-3-image",
    input: { image_url: image, num_layers: 4 },
  },
  {
    tool: "seedream_5_5_image",
    args: { prompt },
    model: "seedream/5-5-text-to-image",
    apiType: "seedream-5-5-image",
    input: { prompt, aspect_ratio: "1:1" },
  },
  {
    tool: "seedream_5_5_image",
    args: {
      prompt,
      image_urls: [image, image2],
      size: "3K",
      aspect_ratio: "16:9",
    },
    model: "seedream/5-5-image-to-image",
    apiType: "seedream-5-5-image",
    input: { prompt, image_urls: [image, image2], size: "3K" },
  },
  {
    tool: "seedream_5_5_image",
    args: { image_url: image, max_images: 10 },
    model: "seedream/5-5-layer-decomposition",
    apiType: "seedream-5-5-image",
    input: { image_url: image, max_images: 10 },
    absent: ["aspect_ratio"],
  },
  {
    tool: "kling_image",
    args: {
      prompt,
      image_urls: [image],
      mode: "series",
      count: 4,
      resolution: "4k",
    },
    model: "kling-4-0/image",
    apiType: "kling-image",
    input: {
      prompt,
      image_urls: [image],
      mode: "series",
      count: 4,
      resolution: "4k",
    },
  },
  {
    tool: "kling_image",
    args: { prompt, skill: "ecommerce", image_urls: [image], length: "long" },
    model: "kling-4-0/long-image",
    apiType: "kling-image",
    input: { prompt, skill: "ecommerce", image_urls: [image], length: "long" },
  },
  {
    tool: "gpt_image_2_6",
    args: { prompt, output_format: "svg", svg_model: "gpt-6-sol" },
    model: "gpt-image-2-6/flare-text-to-image",
    apiType: "gpt-image-2-6",
    input: { prompt, output_format: "svg", svg: { model: "gpt-6-sol" } },
    absent: ["svg_model", "variant"],
  },
  {
    tool: "gpt_image_2_6",
    args: { prompt, variant: "economy", output_format: "gif", frame_count: 16 },
    model: "gpt-image-2-6/economy-text-to-image",
    apiType: "gpt-image-2-6",
    input: { prompt, output_format: "gif", frame_count: "16" },
  },
  {
    tool: "gpt_image_2_6",
    args: {
      prompt,
      variant: "sunburst",
      input_urls: [image],
      mask_url: image2,
    },
    model: "gpt-image-2-6/sunburst-image-to-image",
    apiType: "gpt-image-2-6",
    input: { prompt, input_urls: [image], mask_url: image2 },
  },
  {
    tool: "minimax_h3_image",
    args: { prompt, image_urls: [image], width: 1024, height: 1024 },
    model: "minimax-h3/image-edit",
    apiType: "minimax-h3-image",
    input: { prompt, image_urls: [image], width: 1024, height: 1024 },
  },
  {
    tool: "ltx_video",
    args: { prompt, duration: 20 },
    model: "ltx/2-5-fast-text-to-video",
    apiType: "ltx-video",
    input: { prompt, duration: 20 },
    absent: ["tier"],
  },
  {
    tool: "ltx_video",
    args: { prompt, tier: "pro", image_url: image, duration: 8 },
    model: "ltx/2-5-pro-image-to-video",
    apiType: "ltx-video",
    input: { prompt, image_url: image, duration: 8 },
  },
  {
    tool: "ltx_video",
    args: { prompt, audio_url: video, image_url: image, duration: 7.5 },
    model: "ltx/2-5-fast-audio-to-video",
    apiType: "ltx-video",
    input: { prompt, audio_url: video, image_url: image, duration: 7.5 },
  },
  {
    tool: "longcat_avatar",
    args: { image_url: image, audio_url: video },
    model: "longcat/avatar-1-6",
    apiType: "longcat-avatar-video",
    input: { image_url: image, audio_url: video },
  },
  {
    tool: "omnihuman_2_video",
    args: { image_url: image, audio_url: video, enable_watermark: false },
    model: "omnihuman-2-0",
    apiType: "omnihuman-2-video",
    input: { image_urls: [image], audio_url: video, enable_watermark: false },
    absent: ["image_url"],
  },
  {
    tool: "happywan_video",
    args: {
      prompt,
      tier: "prime",
      reference_video_urls: [video],
      reference_task_type: "edit",
      duration: -1,
    },
    model: "happywan/video-prime",
    apiType: "happywan-video",
    input: {
      prompt,
      reference_video_urls: [video],
      reference_task_type: "edit",
      duration: -1,
    },
    absent: ["tier"],
  },
  {
    tool: "grok_imagine_video",
    args: {
      prompt,
      image_url: image,
      keyframes: [{ url: image2, timestamp_s: 4 }],
    },
    model: "grok-imagine-video-1-5-preview",
    apiType: "grok-imagine-video",
    input: {
      prompt,
      image_urls: [image],
      keyframes: [{ url: image2, timestamp_s: 4 }],
    },
    absent: ["image_url"],
  },
  {
    tool: "grok_imagine_video",
    args: { prompt, task_id: "abc", extend_times: 10 },
    model: "grok-imagine/extend",
    apiType: "grok-imagine-video",
    input: { task_id: "abc", prompt, extend_at: 2, extend_times: "10" },
  },
  {
    tool: "gemini_omni_flash_video",
    args: { prompt, image_urls: [image] },
    model: "google/gemini-omni-flash-1-2",
    apiType: "gemini-omni-flash-video",
    input: { prompt, image_urls: [image], duration: 8 },
  },
  {
    tool: "gemini_omni_flash_video",
    args: { prompt, video_url: video },
    model: "google/gemini-omni-flash-1-2",
    apiType: "gemini-omni-flash-video",
    input: { prompt, video_list: [video] },
    absent: ["duration", "video_url"],
  },
  {
    tool: "gemini_omni_flash_video",
    args: { prompt, task_id: "abc" },
    model: "google/gemini-omni-flash-1-2-extend",
    apiType: "gemini-omni-flash-video",
    input: { prompt, task_id: "abc", duration: 5 },
  },
  {
    tool: "seedance_flash_video",
    args: { prompt, reference_image_urls: [image] },
    model: "bytedance/seedance-2-5-flash",
    apiType: "seedance-flash-video",
    input: { prompt, reference_image_urls: [image] },
  },
  {
    tool: "seedance_flash_video",
    args: { draft_task_id: "draft-1", resolution: "4k" },
    model: "bytedance/seedance-2-5-draft",
    apiType: "seedance-flash-video",
    input: { draft_task_id: "draft-1", resolution: "4k" },
  },
  {
    tool: "seed_audio",
    args: { prompt: 'Woman (warm): "Hallo!"', reference_image_url: image },
    model: "bytedance/seed-audio-1-5-text-to-audio",
    apiType: "seed-audio",
    input: {
      prompt: 'Woman (warm): "Hallo!"',
      reference_image_url: image,
      output_format: "mp3",
    },
  },
  {
    tool: "seed_audio",
    args: { video_url: video, prompt: 'Man: "Go!"' },
    model: "bytedance/seed-audio-1-5-video-to-audio",
    apiType: "seed-audio",
    input: { video_url: video, prompt: 'Man: "Go!"' },
  },
  {
    tool: "seed_audio",
    args: { video_url: video, target_language: "de", output_format: "wav" },
    model: "bytedance/seed-audio-1-5-video-dubbing",
    apiType: "seed-audio",
    input: { video_url: video, target_language: "de", output_format: "wav" },
    absent: ["prompt"],
  },
  {
    tool: "seed_audio",
    args: { audio_url: video },
    model: "bytedance/seed-audio-1-5-audio-separation",
    apiType: "seed-audio",
    input: { audio_url: video },
  },
  {
    tool: "elevenlabs_tts_v4",
    args: { text: "[laughs] Hallo", voice: "Liam", language_code: "de" },
    model: "elevenlabs/text-to-speech-v4",
    apiType: "elevenlabs-tts-v4",
    input: { text: "[laughs] Hallo", voice: "Liam", language_code: "de" },
  },
  {
    tool: "elevenlabs_tts_v4",
    args: {
      turbo: true,
      dialogue: [{ text: "Hi", voice: "Adam" }],
      text: "ignored",
    },
    model: "elevenlabs/text-to-speech-v4-turbo",
    apiType: "elevenlabs-tts-v4",
    input: { dialogue: [{ text: "Hi", voice: "Adam" }] },
    absent: ["text", "turbo"],
  },
  {
    tool: "nemotron_transcribe",
    args: { audio_url: video, timestamps: true },
    model: "nvidia/nemotron-3-5-transcribe",
    apiType: "nemotron-transcribe",
    input: { audio_url: video, timestamps: true },
  },
  {
    tool: "vidu_video",
    args: { image_url: image },
    model: "vidu-q4/image-to-video",
    apiType: "vidu-video",
    input: { image_url: image, duration: 5, resolution: "720p", audio: true },
    absent: ["aspect_ratio"],
  },
  {
    tool: "vidu_video",
    args: { prompt, reference_image_urls: [image, image2] },
    model: "vidu-q4/reference-to-video",
    apiType: "vidu-video",
    input: { prompt, reference_image_urls: [image, image2] },
  },
  {
    tool: "topaz_upscale_video",
    args: { video_url: video },
    model: "topaz/video-upscale",
    apiType: "topaz-video-upscale",
    input: { video_url: video, upscale_factor: "2" },
  },
  {
    tool: "gemini_tts",
    args: { text: "Hallo Aiianer <laugh>" },
    model: "google/gemini-3-8-flash-tts",
    apiType: "gemini-tts",
    input: {
      speakers: [{ speaker_id: "Speaker 1", voice_name: "Fola" }],
      dialogue_turns: [
        { speaker_id: "Speaker 1", text: "Hallo Aiianer <laugh>" },
      ],
    },
  },
  {
    tool: "gemini_tts",
    args: {
      model: "google/gemini-2-5-pro-tts",
      speakers: [
        { speaker_id: "Speaker 1", voice_name: "Puck" },
        { speaker_id: "Speaker 2", voice_name: "Kore", style: "Newscaster" },
      ],
      dialogue_turns: [
        { speaker_id: "Speaker 1", text: "Hi", style: "ignored on 2.5" },
        { speaker_id: "Speaker 2", text: "Hello" },
      ],
      scene: "studio",
    },
    model: "google/gemini-2-5-pro-tts",
    apiType: "gemini-tts",
    input: {
      speakers: [
        { speaker_id: "Speaker 1", voice_name: "Puck", accent: "Neutral" },
        {
          speaker_id: "Speaker 2",
          voice_name: "Kore",
          accent: "Neutral",
          style: "Newscaster",
        },
      ],
      dialogue_turns: [
        { speaker_id: "Speaker 1", text: "Hi" },
        { speaker_id: "Speaker 2", text: "Hello" },
      ],
      scene: "studio",
    },
  },
  {
    tool: "elevenlabs_dialogue",
    args: {
      dialogue: [
        { text: "[laughs] Na?" },
        { text: "Alles gut.", voice: "FGY2WhTYpPnrIDTdsKH5" },
      ],
      language_code: "de",
    },
    model: "elevenlabs/text-to-dialogue-v3",
    apiType: "elevenlabs-dialogue",
    input: {
      dialogue: [
        { text: "[laughs] Na?", voice: "EkK5I93UQWFDigLMpZcX" },
        { text: "Alles gut.", voice: "FGY2WhTYpPnrIDTdsKH5" },
      ],
      stability: 0.5,
      language_code: "de",
    },
  },
  {
    tool: "flux3_klein_image",
    args: { prompt, num_images: 2 },
    model: "flux-3/klein-text-to-image",
    apiType: "flux3-image",
    input: { prompt, num_images: 2, resolution: "1K" },
  },
  {
    tool: "flux3_klein_image",
    args: { prompt, image_urls: [image], aspect_ratio: "auto" },
    model: "flux-3/klein-edit-image",
    apiType: "flux3-image",
    input: { prompt, image_urls: [image], aspect_ratio: "auto" },
  },
  {
    tool: "nano_banana_image",
    args: { model: "nano-banana-pro", prompt, image_input: [image] },
    model: "nano-banana-pro",
    apiType: "nano-banana-edit",
    input: { prompt, image_input: [image], resolution: "1K" },
    absent: ["image_urls", "google_search"],
  },
  {
    tool: "nano_banana_image",
    args: { model: "nano-banana-2-1", prompt, aspect_ratio: "1:8" },
    model: "nano-banana-2-1",
    apiType: "nano-banana-image",
    input: { prompt, image_input: [], aspect_ratio: "1:8" },
  },
  // 2026-12-24 round
  {
    tool: "muse_video",
    args: { prompt, duration: 10 },
    model: "muse/video-2-0",
    apiType: "muse-video",
    input: { prompt, duration: 10 },
    // Kie.ai answers 422 to these names
    absent: ["images", "aspect_ratio", "watermark"],
  },
  {
    tool: "muse_video",
    args: {
      prompt: "use @Image1 as the first frame, move like @Video1",
      reference_images: [image],
      reference_videos: [video],
      ratio: "9:16",
      duration: -1,
    },
    model: "muse/video-2-0",
    apiType: "muse-video",
    input: {
      reference_images: [image],
      reference_videos: [video],
      ratio: "9:16",
      duration: -1,
    },
  },
  {
    tool: "muse_video",
    args: { prompt: "the previous video goes on", previous_video: video },
    model: "muse/video-2-0",
    apiType: "muse-video",
    input: { previous_video: video },
  },
  {
    tool: "seedance_2_6_video",
    args: { prompt, resolution: "4k" },
    model: "bytedance/seedance-2-6",
    apiType: "seedance-2-6-video",
    input: { prompt, resolution: "4k" },
    absent: ["variant"],
  },
  {
    tool: "seedance_2_6_video",
    args: {
      prompt,
      variant: "flash",
      reference_video_urls: [video],
      omni_reference_task_type: "edit",
    },
    model: "bytedance/seedance-2-6-flash",
    apiType: "seedance-2-6-video",
    input: { omni_reference_task_type: "edit", duration: -1 },
  },
  {
    tool: "kling_4_5_video",
    args: { prompt, duration: 45, aspect_ratio: "9:16" },
    model: "kling-4.5-preview/text-to-video",
    apiType: "kling-4.5-video",
    input: { prompt, duration: 45, aspect_ratio: "9:16" },
  },
  {
    tool: "kling_4_5_video",
    args: { first_frame_url: image, last_frame_url: image2, draft: true },
    model: "kling-4.5-preview/image-to-video",
    apiType: "kling-4.5-video",
    input: { first_frame_url: image, last_frame_url: image2, draft: true },
    absent: ["resolution", "aspect_ratio"],
  },
  {
    tool: "kling_4_5_video",
    args: { draft_task_id: "draft-1" },
    model: "kling-4.5-preview/draft-to-video",
    apiType: "kling-4.5-video",
    input: { draft_task_id: "draft-1" },
    absent: ["prompt", "resolution", "duration", "draft"],
  },
  {
    tool: "magi_video",
    args: { prompt, aspect_ratio: "21:9" },
    model: "magi-2/text-to-video",
    apiType: "magi-2-video",
    input: { prompt, aspect_ratio: "21:9" },
  },
  {
    tool: "magi_video",
    args: { prompt, first_frame_url: image, generate_audio: false },
    model: "magi-2/image-to-video",
    apiType: "magi-2-video",
    input: { first_frame_url: image, generate_audio: false },
    absent: ["aspect_ratio"],
  },
  {
    tool: "magi_video",
    args: { prompt, reference_audio_urls: [video] },
    model: "magi-2/reference-to-video",
    apiType: "magi-2-video",
    input: { reference_audio_urls: [video] },
  },
  {
    tool: "ideogram_image",
    args: { prompt, width: 3072, height: 2048 },
    model: "ideogram/v4-6-dev-text-to-image",
    apiType: "ideogram-4-6-image",
    input: { prompt, image_size: { width: 3072, height: 2048 } },
    absent: ["width", "height"],
  },
  {
    tool: "ideogram_image",
    args: { prompt, image_url: image, reference_image_urls: [image2] },
    model: "ideogram/v4-6-dev-edit",
    apiType: "ideogram-4-6-image",
    input: {
      image_url: image,
      reference_image_urls: [image2],
      image_size: "auto",
    },
    absent: ["enable_prompt_expansion"],
  },
  {
    tool: "seed3d_model",
    args: {
      front_image_url: image,
      geometry_quality: "high",
      geometry_detail: "micro",
      texture: false,
      file_format: "stl",
    },
    model: "bytedance/seed3d-3-0-image-to-3d",
    apiType: "seed3d-model",
    input: { front_image_url: image, texture: false, file_format: "stl" },
    absent: ["mesh_url", "preserve_uv"],
  },
  {
    tool: "seed3d_model",
    args: { mesh_url: "https://example.com/m.glb", front_image_url: image },
    model: "bytedance/seed3d-3-0-mesh-to-texture",
    apiType: "seed3d-model",
    input: { mesh_url: "https://example.com/m.glb", front_image_url: image },
    absent: ["geometry_quality", "face_count", "geometry_detail", "texture"],
  },
  {
    tool: "kie_upscale_image",
    args: { image_url: image },
    model: "kie/image-upscale",
    apiType: "kie-image-upscale",
    input: { image_url: image, upscale_factor: "2" },
  },
  {
    tool: "kie_upscale_video",
    args: { video_url: video, resolution: "4K" },
    model: "video/upscale",
    apiType: "kie-video-upscale",
    input: { video_url: video, resolution: "4K" },
  },
  {
    tool: "nsfw_moderation",
    args: { text: prompt, scene: "strict" },
    model: "kie/nsfw-moderation",
    apiType: "nsfw-moderation",
    input: { text: prompt, scene: "strict" },
  },
];

test.each(routes)(
  "$tool -> $model",
  async ({ tool, args, model, apiType, input, absent }) => {
    const fetchMock = jest
      .spyOn(globalThis, "fetch")
      .mockImplementation(
        async () =>
          new Response(
            JSON.stringify({ code: 200, data: { taskId: "task-1" } }),
          ),
      );
    const result = await getTool(tool)!.run(args, ctx);
    expect(JSON.parse(result.content[0].text)).toMatchObject({
      success: true,
    });
    expect(String(fetchMock.mock.calls[0]?.[0])).toBe(
      "https://provider.example/api/v1/jobs/createTask",
    );
    const body = JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body));
    expect(body.model).toBe(model);
    expect(body.input).toMatchObject(input);
    for (const key of absent ?? []) expect(body.input).not.toHaveProperty(key);
    expect(body.callBackUrl).toBe(callback);

    const task = await ctx.db.getTask("task-1");
    expect(task).toMatchObject({ api_type: apiType, status: "pending" });
    await ctx.client.getTaskStatus("task-1", task!.api_type);
    expect(String(fetchMock.mock.calls[1]?.[0])).toContain(
      "/jobs/recordInfo?taskId=task-1",
    );

    const plan = prepareGenerationPlan(
      [{ tool, args }],
      new Map(TOOL_REGISTRY.map((item) => [item.name, item])),
    );
    expect(plan.items[0].model).toBe(model);
  },
);

test("Seed3D tasks get a 3D polling hint", async () => {
  jest.spyOn(globalThis, "fetch").mockImplementation(
    async () =>
      new Response(
        JSON.stringify({
          code: 200,
          data: { taskId: "task-3d", state: "waiting" },
        }),
      ),
  );
  await getTool("seed3d_model")!.run({ front_image_url: image }, ctx);
  const status = await getTool("get_task_status")!.run(
    { task_id: "task-3d" },
    ctx,
  );
  expect(JSON.parse(status.content[0].text).polling_strategy).toMatchObject({
    task_type: "3d",
    max_wait_time_seconds: 600,
  });
});

test.each([
  ["kling_omni_video", { prompt, mode: "image-to-video" }],
  [
    "kling_omni_video",
    { prompt, customize_multi_shots: true, prefer_multi_shots: true },
  ],
  [
    "kling_omni_video",
    {
      prompt,
      customize_multi_shots: true,
      multi_prompt: [
        { prompt: "a", duration: 10 },
        { prompt: "b", duration: 10 },
      ],
    },
  ],
  ["vidu_video", { prompt }],
  ["vidu_video", { reference_image_urls: [image] }],
  ["flux3_klein_image", { prompt, width: 1024 }],
  ["flux3_klein_image", { prompt, aspect_ratio: "auto" }],
  [
    "gemini_tts",
    { model: "google/gemini-3-1-flash-tts", text: "x", voice_name: "Fola" },
  ],
  ["gemini_tts", {}],
  ["elevenlabs_dialogue", { dialogue: [{ text: "x".repeat(5001) }] }],
  [
    "nano_banana_image",
    { model: "nano-banana-pro", prompt, aspect_ratio: "1:8" },
  ],
  [
    "nano_banana_image",
    {
      model: "nano-banana-pro",
      prompt,
      image_input: Array.from({ length: 9 }, () => image),
    },
  ],
  // 2026-12 round
  ["pixverse_video", { prompt, quality: "360p" }],
  ["pixverse_video", { prompt, version: "v6-max", duration: 30 }],
  ["pixverse_video", { prompt, audio_references: [{ audio_url: video }] }],
  ["kling_4_video", { prompt, variant: "flash", duration: 25 }],
  ["kling_4_video", { prompt, variant: "flash", last_frame_url: image }],
  ["kling_4_video", { prompt, aspect_ratio: "4:3" }],
  ["nano_banana_3_image", {}],
  [
    "nano_banana_3_image",
    { mode: "upscale", image_url: image, resolution: "1K" },
  ],
  ["nano_banana_3_image", { mode: "segment", image_url: image }],
  ["nano_banana_3_image", { prompt, mask_url: image }],
  ["seedream_5_5_image", { prompt: "abc" }],
  ["seedream_5_5_image", { prompt, image_urls: [image], size: "3K" }],
  ["seedream_5_5_image", { image_url: image, size: "3K" }],
  ["kling_image", { prompt, skill: "ecommerce" }],
  ["kling_image", { prompt, skill: "webpage", image_urls: [image] }],
  ["kling_image", { prompt, mode: "series" }],
  ["gpt_image_2_6", { prompt, variant: "economy", resolution: "4K" }],
  ["gpt_image_2_6", { prompt, frame_count: 9 }],
  ["gpt_image_2_6", { prompt, mask_url: image }],
  ["minimax_h3_image", { prompt, width: 1024 }],
  ["minimax_h3_image", { prompt, width: 1024, height: 1024, resolution: "2K" }],
  ["ltx_video", { prompt, tier: "pro", duration: 12 }],
  ["ltx_video", { prompt, tier: "pro", audio_url: video }],
  ["ltx_video", { prompt, duration: 7 }],
  ["ltx_video", { prompt, resolution: "1440p", duration: 14 }],
  ["longcat_avatar", { image_url: image }],
  [
    "omnihuman_2_video",
    { image_url: image, audio_url: video, prompt: "x".repeat(301) },
  ],
  ["happywan_video", {}],
  [
    "happywan_video",
    { first_frame_url: image, reference_image_urls: [image2] },
  ],
  ["happywan_video", { prompt, reference_task_type: "edit" }],
  ["grok_imagine_video", { prompt }],
  [
    "grok_imagine_video",
    { image_url: image, keyframes: [{ url: image2, timestamp_s: 8 }] },
  ],
  ["grok_imagine_video", { task_id: "abc" }],
  ["gemini_omni_flash_video", { prompt, last_frame_url: image }],
  ["gemini_omni_flash_video", { prompt, video_url: video, duration: 5 }],
  ["gemini_omni_flash_video", { prompt, task_id: "abc", resolution: "720p" }],
  ["seedance_flash_video", { prompt, resolution: "1080p" }],
  ["seedance_flash_video", { draft_task_id: "d", prompt }],
  [
    "seedance_flash_video",
    { prompt, first_frame_url: image, reference_image_urls: [image] },
  ],
  ["seed_audio", {}],
  ["seed_audio", { video_url: video }],
  ["seed_audio", { prompt, target_language: "de" }],
  [
    "seed_audio",
    { prompt, reference_image_url: image, reference_audio_urls: [video] },
  ],
  ["elevenlabs_tts_v4", { text: "Hallo" }],
  [
    "nemotron_transcribe",
    { audio_url: video, timestamps: true, target_language: "en" },
  ],
  // 2026-12-24 round
  ["muse_video", {}],
  ["muse_video", { prompt: "  " }],
  ["muse_video", { prompt, duration: 3 }],
  ["muse_video", { prompt, duration: 31 }],
  ["muse_video", { prompt: "use @Image1" }],
  ["muse_video", { prompt: "use @Image2", reference_images: [image] }],
  [
    "muse_video",
    { prompt, reference_images: Array.from({ length: 21 }, () => image) },
  ],
  ["seedance_2_6_video", {}],
  ["seedance_2_6_video", { prompt, variant: "flash", resolution: "4k" }],
  [
    "seedance_2_6_video",
    {
      prompt,
      variant: "flash",
      reference_image_urls: Array.from({ length: 11 }, () => image),
    },
  ],
  ["seedance_2_6_video", { prompt, last_frame_url: image }],
  ["seedance_2_6_video", { prompt, omni_reference_task_type: "reference" }],
  [
    "seedance_2_6_video",
    {
      prompt,
      reference_image_urls: [image],
      omni_reference_task_type: "extend",
    },
  ],
  [
    "seedance_2_6_video",
    {
      prompt,
      reference_video_urls: [video],
      omni_reference_task_type: "edit",
      duration: 5,
    },
  ],
  ["kling_4_5_video", {}],
  ["kling_4_5_video", { prompt, duration: 46 }],
  ["kling_4_5_video", { prompt, last_frame_url: image }],
  ["kling_4_5_video", { prompt, draft: true, resolution: "1080p" }],
  ["kling_4_5_video", { draft_task_id: "d", prompt }],
  ["kling_4_5_video", { first_frame_url: image, aspect_ratio: "16:9" }],
  [
    "magi_video",
    { prompt, first_frame_url: image, reference_image_urls: [image2] },
  ],
  ["magi_video", { prompt, last_frame_url: image }],
  ["ideogram_image", { prompt, reference_image_urls: [image] }],
  ["ideogram_image", { prompt, width: 1024 }],
  ["ideogram_image", { prompt, width: 1000, height: 1024 }],
  ["ideogram_image", { prompt, width: 4096, height: 256 }],
  ["seed3d_model", {}],
  ["seed3d_model", { front_image_url: image, file_format: "stl" }],
  ["seed3d_model", { front_image_url: image, geometry_detail: "micro" }],
  ["seed3d_model", { front_image_url: image, face_count: 2000000 }],
  ["seed3d_model", { front_image_url: image, preserve_uv: true }],
  ["seed3d_model", { front_image_url: image, mesh_url: image, texture: true }],
  ["kie_upscale_image", { image_url: image, upscale_factor: "3" }],
  ["kie_upscale_video", { video_url: video, resolution: "8K" }],
  ["nsfw_moderation", { scene: "strict" }],
])("%s rejects invalid input (case %#)", async (tool, args) => {
  const fetchMock = jest.spyOn(globalThis, "fetch");
  const result = await getTool(tool)!.run(args, ctx);
  expect(JSON.parse(result.content[0].text).success).toBe(false);
  expect(fetchMock).not.toHaveBeenCalled();
});
