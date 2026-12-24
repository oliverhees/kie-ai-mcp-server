export interface ModelCatalogEntry {
  toolName: string;
  model: string;
  capabilities: string[];
  description: string;
  status: "active" | "paused";
  evidenceUrl: string;
  defaultProfile?: string;
}

const marketDocs = "https://docs.kie.ai/market-api/quickstart";

/**
 * This is intentionally metadata only. Request schemas and endpoint routing stay
 * with the registered tools that own them.
 */
export const MODEL_CATALOG: ModelCatalogEntry[] = [
  // fork models (oliverhees)
  {
    toolName: "muse_video",
    model: "muse/video-2-0",
    capabilities: [
      "text to video",
      "image to video",
      "reference to video",
      "video continuation",
    ],
    description: "Muse Video 2.0 with sound, references and shot continuation.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/muse/video-2-0",
  },
  {
    toolName: "seedance_2_6_video",
    model: "bytedance/seedance-2-6",
    capabilities: [
      "text to video",
      "image to video",
      "reference to video",
      "video edit",
      "video extend",
    ],
    description: "Seedance 2.6 (up to 4K) and 2.6 Flash.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/bytedance/seedance-2-6",
  },
  {
    toolName: "kling_4_5_video",
    model: "kling-4.5-preview/text-to-video",
    capabilities: ["text to video", "image to video", "draft"],
    description: "Kling 4.5 Preview, 3-45s, 480p drafts and 1080p.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/kling/v4-5-preview-text-to-video",
  },
  {
    toolName: "magi_video",
    model: "magi-2/text-to-video",
    capabilities: ["text to video", "image to video", "reference to video"],
    description: "MAGI-2 1080p video with synchronized sound.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/magi-2/text-to-video",
  },
  {
    toolName: "ideogram_image",
    model: "ideogram/v4-6-dev-text-to-image",
    capabilities: ["image generation", "image editing", "typography"],
    description: "Ideogram 4.6 Dev text-to-image and editing.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/ideogram/v4-6-dev-text-to-image",
  },
  {
    toolName: "seed3d_model",
    model: "bytedance/seed3d-3-0-image-to-3d",
    capabilities: ["image to 3d", "3d texture"],
    description: "Seed3D 3.0 image-to-3D models and mesh texturing.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/bytedance/seed3d-3-0-image-to-3d",
  },
  {
    toolName: "kie_upscale_image",
    model: "kie/image-upscale",
    capabilities: ["image upscale"],
    description: "Kie Image Upscaler, 1x to 8x.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/kie/image-upscale",
  },
  {
    toolName: "kie_upscale_video",
    model: "video/upscale",
    capabilities: ["video upscale"],
    description: "Kie Video Upscaler to 1080P, 2K or 4K.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/kie/video-upscale",
  },
  {
    toolName: "nsfw_moderation",
    model: "kie/nsfw-moderation",
    capabilities: ["moderation"],
    description: "Text and image NSFW check with a pass or block verdict.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/kie/nsfw-moderation",
  },
  {
    toolName: "nano_banana_3_image",
    model: "nano-banana-3",
    capabilities: [
      "image generation",
      "image editing",
      "image upscale",
      "segmentation",
      "layer decomposition",
    ],
    description:
      "Nano Banana 3 generation/editing up to 8K, upscale, segment and layer decomposition.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/google/nano-banana-3",
  },
  {
    toolName: "seedream_5_5_image",
    model: "seedream/5-5-text-to-image",
    capabilities: ["image generation", "image editing", "layer decomposition"],
    description:
      "Seedream 5.5 text-to-image, image-to-image and layer decomposition.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/seedream/5-5-text-to-image",
  },
  {
    toolName: "kling_image",
    model: "kling-4-0/image",
    capabilities: ["image generation", "image editing", "long image"],
    description:
      "Kling Image 4.0 images, series and long images (ecommerce, webpage).",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/kling-4-0/image",
  },
  {
    toolName: "gpt_image_2_6",
    model: "gpt-image-2-6/flare-text-to-image",
    capabilities: ["image generation", "image editing", "gif", "svg"],
    description:
      "GPT Image 2.6 Flare, Sunburst and Economy generation and editing.",
    status: "active",
    evidenceUrl:
      "https://docs.kie.ai/market/gpt/gpt-image-2-6-flare-text-to-image",
  },
  {
    toolName: "minimax_h3_image",
    model: "minimax-h3/text-to-image",
    capabilities: ["image generation", "image editing"],
    description: "MiniMax H3 Image text-to-image and image editing.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/minimax-h3/text-to-image",
  },
  {
    toolName: "ltx_video",
    model: "ltx/2-5-fast-text-to-video",
    capabilities: ["text to video", "image to video", "audio to video"],
    description: "LTX 2.5 Fast and Pro video with sound.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/ltx/2-5-fast-text-to-video",
  },
  {
    toolName: "longcat_avatar",
    model: "longcat/avatar-1-6",
    capabilities: ["talking avatar", "lip sync"],
    description: "LongCat Avatar 1.6 talking-head video from image and audio.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/longcat/avatar-1-6",
  },
  {
    toolName: "omnihuman_2_video",
    model: "omnihuman-2-0",
    capabilities: ["talking avatar", "lip sync"],
    description: "OmniHuman 2.0 image + audio to talking video.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/omnihuman-2-0",
  },
  {
    toolName: "happywan_video",
    model: "happywan/video",
    capabilities: [
      "text to video",
      "image to video",
      "reference to video",
      "video edit",
      "video extend",
    ],
    description: "HappyWan video and video prime.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/happywan/video",
  },
  {
    toolName: "grok_imagine_video",
    model: "grok-imagine-video-1-5-preview",
    capabilities: ["image to video", "keyframes", "video extend"],
    description: "Grok Imagine Video 1.5 Preview and video extend.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/grok-imagine/1-5-preview",
  },
  {
    toolName: "gemini_omni_flash_video",
    model: "google/gemini-omni-flash-1-2",
    capabilities: [
      "text to video",
      "reference to video",
      "video edit",
      "video extend",
    ],
    description: "Gemini Omni Flash 1.2 video and extend.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/google/gemini-omni-flash-1-2",
  },
  {
    toolName: "seedance_flash_video",
    model: "bytedance/seedance-2-5-flash",
    capabilities: [
      "text to video",
      "image to video",
      "reference to video",
      "draft finalize",
    ],
    description: "Seedance 2.5 Flash video and 2.5 draft finalize.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/bytedance/seedance-2-5-flash",
  },
  {
    toolName: "seed_audio",
    model: "bytedance/seed-audio-1-5-text-to-audio",
    capabilities: [
      "text to audio",
      "video to audio",
      "video dubbing",
      "audio separation",
    ],
    description:
      "Seed Audio 1.5 speech, soundtracks, dubbing and stem separation.",
    status: "active",
    evidenceUrl:
      "https://docs.kie.ai/market/bytedance/seed-audio-1-5-text-to-audio",
  },
  {
    toolName: "elevenlabs_tts_v4",
    model: "elevenlabs/text-to-speech-v4",
    capabilities: ["text to speech", "dialogue"],
    description: "ElevenLabs Eleven v4 and v4 Turbo text-to-speech.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/elevenlabs/text-to-speech-v4",
  },
  {
    toolName: "nemotron_transcribe",
    model: "nvidia/nemotron-3-5-transcribe",
    capabilities: ["speech to text", "translation"],
    description: "NVIDIA Nemotron 3.5 transcription and translation.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/nvidia/nemotron-3-5-transcribe",
  },
  {
    toolName: "kling_omni_video",
    model: "kling-3.0-omni/text-to-video",
    capabilities: [
      "text to video",
      "image to video",
      "reference to video",
      "video transformation",
    ],
    description:
      "Kling 3.0 Omni text, image, reference and transformation video.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/kling/v3-omni-text-to-video",
  },
  {
    toolName: "kling_4_video",
    model: "kling-4.0/reference-to-video",
    capabilities: ["text to video", "reference to video", "keyframe to video"],
    description:
      "Kling 4.0 and 4.0 Flash reference-to-video and keyframe-to-video.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/kling/v4-reference-to-video",
  },
  {
    toolName: "pixverse_video",
    model: "pixverse-v7/text-to-video",
    capabilities: ["text to video", "image to video"],
    description: "PixVerse V7 and V6 Max text, image and reference-to-video.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/pixverse/v7-text-to-video",
  },
  {
    toolName: "vidu_video",
    model: "vidu-q4/image-to-video",
    capabilities: ["image to video", "reference to video"],
    description: "Vidu Q4 image-to-video and reference-to-video.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/vidu-q4/image-to-video",
  },
  {
    toolName: "topaz_upscale_video",
    model: "topaz/video-upscale",
    capabilities: ["video upscale"],
    description: "Topaz video upscale (1x, 2x, 4x).",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/topaz/video-upscale",
  },
  {
    toolName: "gemini_tts",
    model: "google/gemini-3-8-flash-tts",
    capabilities: ["text to speech", "dialogue", "voice clone"],
    description: "Gemini 3.8 Flash, 3.8 Flash Lite, 3.1 Flash and 2.5 Pro TTS.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/google/gemini-3-8-flash-tts",
  },
  {
    toolName: "elevenlabs_dialogue",
    model: "elevenlabs/text-to-dialogue-v3",
    capabilities: ["dialogue", "text to speech"],
    description: "ElevenLabs v3 multi-voice text-to-dialogue.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/elevenlabs/text-to-dialogue-v3",
  },
  {
    toolName: "flux3_klein_image",
    model: "flux-3/klein-text-to-image",
    capabilities: ["image generation", "image editing"],
    description: "FLUX 3 Klein text-to-image and image editing.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/flux3/klein-text-to-image",
  },
  {
    toolName: "nano_banana_image",
    model: "nano-banana-2",
    capabilities: ["image generation", "image editing"],
    description: "Nano Banana 2 image generation and editing.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/google/nano-banana-2-lite",
    defaultProfile: "image-fast",
  },
  {
    toolName: "bytedance_seedream_image",
    model: "seedream-5-pro",
    capabilities: ["image generation", "image editing", "layer decomposition"],
    description:
      "Seedream 5 Pro (5-pro) and Flash (5-flash) generation, editing, and layer decomposition.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/seedream/5-pro-text-to-image",
  },
  {
    toolName: "qwen_image",
    model: "qwen3",
    capabilities: ["image generation", "image editing"],
    description:
      "Qwen3 (qwen3) and Qwen3 Pro (qwen3-pro) image generation and editing.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/qwen3/text-to-image",
  },
  {
    toolName: "gpt_image",
    model: "gpt-image-2-5-flare",
    capabilities: ["image generation", "image editing"],
    description: "GPT Image 2.5 Flare and Sunburst generation and editing.",
    status: "active",
    evidenceUrl:
      "https://docs.kie.ai/market/gpt/gpt-image-2-5-flare-text-to-image",
  },
  {
    toolName: "flux_kontext_image",
    model: "flux-kontext-pro",
    capabilities: ["image generation", "image editing"],
    description: "Flux Kontext generation and editing.",
    status: "active",
    evidenceUrl: marketDocs,
  },
  {
    toolName: "flux2_image",
    model: "flux-2-pro",
    capabilities: ["image generation", "image editing"],
    description: "Flux 2 generation and image-to-image.",
    status: "active",
    evidenceUrl: marketDocs,
  },
  {
    toolName: "z_image",
    model: "z-image",
    capabilities: ["image generation"],
    description: "Tongyi-MAI Z-Image generation.",
    status: "active",
    evidenceUrl: marketDocs,
  },
  {
    toolName: "topaz_upscale_image",
    model: "topaz-image-upscale",
    capabilities: ["image upscale"],
    description: "Topaz image enhancement and upscaling.",
    status: "active",
    evidenceUrl: marketDocs,
  },
  {
    toolName: "ideogram_reframe",
    model: "ideogram-v3-reframe",
    capabilities: ["image reframe"],
    description: "Ideogram aspect-ratio reframing.",
    status: "active",
    evidenceUrl: marketDocs,
  },
  {
    toolName: "recraft_remove_background",
    model: "recraft-remove-background",
    capabilities: ["background removal"],
    description: "Recraft background removal.",
    status: "active",
    evidenceUrl: marketDocs,
  },
  {
    toolName: "midjourney_generate",
    model: "midjourney",
    capabilities: ["image generation", "image to image", "image to video"],
    description: "Midjourney image and video generation modes.",
    status: "active",
    evidenceUrl: marketDocs,
  },
  {
    toolName: "veo3_generate_video",
    model: "veo3",
    capabilities: ["text to video", "image to video", "audio"],
    description: "Google Veo 3 video generation.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/veo3-api/quickstart",
    defaultProfile: "veo-fast",
  },
  {
    toolName: "bytedance_seedance_video",
    model: "bytedance/seedance-2-5",
    capabilities: [
      "text to video",
      "image to video",
      "reference to video",
      "audio",
    ],
    description: "ByteDance Seedance 2.5 video generation.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/bytedance/seedance-2-5",
    defaultProfile: "seedance-safe",
  },
  {
    toolName: "kling_video",
    model: "kling-3.0",
    capabilities: ["text to video", "image to video", "audio", "multi shot"],
    description: "Kling 3.0 video generation.",
    status: "active",
    evidenceUrl: marketDocs,
    defaultProfile: "kling-safe",
  },
  {
    toolName: "hailuo_video",
    model: "minimax-h3",
    capabilities: ["text to video", "image to video", "reference to video"],
    description: "MiniMax H3 video generation.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/minimax-h3/reference-to-video",
    defaultProfile: "hailuo-safe",
  },
  {
    toolName: "wan_video",
    model: "wan/3-0-video",
    capabilities: [
      "text to video",
      "image to video",
      "reference to video",
      "file to video",
      "link to video",
      "audio",
    ],
    description:
      "Wan 3.0 standard (wan/3-0-video) and Prime (wan/3-0-video-prime) multimodal video generation.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/wan/3-0-video",
  },
  {
    toolName: "wan_image",
    model: "wan/2-7-image",
    capabilities: [
      "image generation",
      "image editing",
      "sequential images",
      "bounding boxes",
    ],
    description:
      "Wan 2.7 Image (wan/2-7-image) and Image Pro (wan/2-7-image-pro) generation, sequential output, and interactive editing.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/wan/2-7-image",
  },
  {
    toolName: "wan_animate",
    model: "wan-animate",
    capabilities: ["character animation", "character replacement"],
    description: "Wan character animation and replacement.",
    status: "active",
    evidenceUrl: marketDocs,
  },
  {
    toolName: "happyhorse_video",
    model: "happyhorse-1.1",
    capabilities: ["text to video", "image to video", "reference to video"],
    description:
      "HappyHorse 1.1 text, image, and reference-to-video generation.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/market/happyhorse-1-1/text-to-video",
  },
  {
    toolName: "runway_aleph_video",
    model: "runway-aleph",
    capabilities: ["video editing"],
    description: "Runway Aleph video transformation.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/runway-api/quickstart",
  },
  {
    toolName: "grok_imagine",
    model: "grok-imagine-image-2-0",
    capabilities: [
      "text to image",
      "image to image",
      "text to video",
      "image to video",
      "image upscale",
    ],
    description:
      "Grok Imagine Image 2.0 image generation and Grok Imagine video generation.",
    status: "active",
    evidenceUrl:
      "https://docs.kie.ai/market/grok-imagine-image-2-0/text-to-image",
  },
  {
    toolName: "infinitalk_lip_sync",
    model: "infinitalk",
    capabilities: ["lip sync", "talking avatar"],
    description: "InfiniTalk lip-sync video generation.",
    status: "active",
    evidenceUrl: marketDocs,
  },
  {
    toolName: "kling_avatar",
    model: "kling-avatar",
    capabilities: ["lip sync", "talking avatar"],
    description: "Kling talking-avatar generation.",
    status: "active",
    evidenceUrl: marketDocs,
  },
  {
    toolName: "omnihuman_video",
    model: "omnihuman-1.5",
    capabilities: ["talking avatar", "lip sync"],
    description: "OmniHuman avatar video generation.",
    status: "active",
    evidenceUrl: marketDocs,
  },
  {
    toolName: "gemini_omni",
    model: "gemini-omni",
    capabilities: ["text to video", "character", "voice"],
    description: "Gemini Omni video, character, and voice generation.",
    status: "active",
    evidenceUrl: marketDocs,
  },
  {
    toolName: "suno_generate_music",
    model: "V6",
    capabilities: ["music generation"],
    description:
      "Suno V6, V6 Mini (V6_MINI), and V6 Wild (V6_WILD) music generation with lyrics and media references.",
    status: "active",
    evidenceUrl: "https://docs.kie.ai/suno-api/generate-music",
  },
  {
    toolName: "elevenlabs_tts",
    model: "elevenlabs-tts",
    capabilities: ["text to speech"],
    description: "ElevenLabs text-to-speech.",
    status: "active",
    evidenceUrl: marketDocs,
  },
  {
    toolName: "elevenlabs_ttsfx",
    model: "elevenlabs-sound-effects",
    capabilities: ["sound effects"],
    description: "ElevenLabs sound-effect generation.",
    status: "active",
    evidenceUrl: marketDocs,
  },
];

export function getCatalogEntry(
  toolName: string,
): ModelCatalogEntry | undefined {
  return MODEL_CATALOG.find((entry) => entry.toolName === toolName);
}

export function filterCatalog(filter?: string): ModelCatalogEntry[] {
  if (!filter?.trim()) return MODEL_CATALOG;
  const terms = filter.toLowerCase().split(/\s+/).filter(Boolean);
  return MODEL_CATALOG.filter((entry) => {
    const searchable = [
      entry.toolName,
      entry.model,
      entry.description,
      ...entry.capabilities,
    ]
      .join(" ")
      .toLowerCase();
    return terms.every((term) => searchable.includes(term));
  });
}
