import { z } from "zod";

/**
 * Fork (oliverhees) schemas for the 2026-12 model round. Kept out of types.ts
 * so upstream merges stay conflict-free. Request shapes follow
 * docs.kie.ai/market (checked 2026-12-15).
 */

/** Task api_types of the fork's Market API tools, grouped for polling hints. */
export const FORK_MARKET_API_TYPES = {
  image: [
    "nano-banana-3-image",
    "seedream-5-5-image",
    "kling-image",
    "gpt-image-2-6",
    "minimax-h3-image",
    "ideogram-4-6-image",
    "kie-image-upscale",
    "nsfw-moderation",
  ],
  video: [
    "ltx-video",
    "longcat-avatar-video",
    "omnihuman-2-video",
    "happywan-video",
    "grok-imagine-video",
    "gemini-omni-flash-video",
    "seedance-flash-video",
    "muse-video",
    "seedance-2-6-video",
    "kling-4.5-video",
    "magi-2-video",
    "kie-video-upscale",
  ],
  audio: ["seed-audio", "elevenlabs-tts-v4", "nemotron-transcribe"],
  model3d: ["seed3d-model"],
} as const;

export type ForkMarketApiType =
  (typeof FORK_MARKET_API_TYPES)[keyof typeof FORK_MARKET_API_TYPES][number];

const ALL_FORK_MARKET_API_TYPES: readonly string[] = [
  ...FORK_MARKET_API_TYPES.image,
  ...FORK_MARKET_API_TYPES.video,
  ...FORK_MARKET_API_TYPES.audio,
  ...FORK_MARKET_API_TYPES.model3d,
];

export function isForkMarketApiType(
  apiType: string,
): apiType is ForkMarketApiType {
  return ALL_FORK_MARKET_API_TYPES.includes(apiType);
}

const httpUrl = z.string().regex(/^https?:\/\/.+/, "Must be an http(s) URL");
const callBackUrl = z.string().url().optional();
const audioFormat = z
  .enum(["mp3", "wav"])
  .default("mp3")
  .optional()
  .describe("Output audio format (default mp3)");

// ---------------------------------------------------------------------------
// Seed Audio 1.5 (ByteDance)
// ---------------------------------------------------------------------------

export const SEED_AUDIO_LANGUAGES = [
  "zh",
  "en",
  "ja",
  "ko",
  "de",
  "fr",
  "pt-BR",
  "th",
  "id",
  "vi",
  "ms",
  "fil",
  "it",
  "ru",
  "nl",
  "pl",
  "tr",
  "sv",
  "es-ES",
  "es-MX",
  "ar",
  "pt-PT",
  "fi",
  "da",
  "no",
  "cs",
  "hu",
  "el",
  "ro",
  "hi",
] as const;

export const SeedAudioSchema = z
  .object({
    prompt: z
      .string()
      .min(1)
      .max(10000)
      .optional()
      .describe(
        'Text/video-to-audio: the exact words to speak in quotes, e.g. Woman (warm): "Hello!". Timeline syntax allowed (00:02-00:05 ...). Separation: optional description of the tracks wanted',
      ),
    video_url: httpUrl
      .optional()
      .describe(
        "MP4/MOV (4-360s, 480p-1080p) -> video-to-audio soundtrack, or video dubbing with target_language",
      ),
    target_language: z
      .enum(SEED_AUDIO_LANGUAGES)
      .optional()
      .describe(
        "Video dubbing: translate the video's Chinese/English speech into this language (e.g. de, en, es-ES)",
      ),
    audio_url: httpUrl
      .optional()
      .describe(
        "MP3/WAV (2-360s) -> audio separation into speech, sound effects and music tracks",
      ),
    reference_audio_urls: z
      .array(httpUrl)
      .min(1)
      .max(6)
      .optional()
      .describe(
        "Text/video-to-audio: up to 6 MP3/WAV voice references (2-30s each); refer to them in the prompt in order",
      ),
    reference_image_url: httpUrl
      .optional()
      .describe(
        "Text-to-audio only: one scene image (not with reference_audio_urls)",
      ),
    output_format: audioFormat,
    callBackUrl,
  })
  .refine((d) => !(d.target_language && !d.video_url), {
    message: "target_language needs video_url (video dubbing)",
    path: ["target_language"],
  })
  .refine((d) => !(d.video_url && d.audio_url), {
    message: "Use either video_url or audio_url, not both",
    path: ["audio_url"],
  })
  .refine((d) => !!d.prompt || !!d.audio_url || !!d.target_language, {
    message:
      "prompt is required for text-to-audio and video-to-audio (quote the exact words to speak)",
    path: ["prompt"],
  })
  .refine((d) => !(d.reference_image_url && (d.video_url || d.audio_url)), {
    message: "reference_image_url is only for text-to-audio",
    path: ["reference_image_url"],
  })
  .refine(
    (d) =>
      !(
        d.reference_audio_urls &&
        (d.reference_image_url || d.audio_url || d.target_language)
      ),
    {
      message:
        "reference_audio_urls is only for text-to-audio (without reference_image_url) or video-to-audio",
      path: ["reference_audio_urls"],
    },
  )
  .refine((d) => !(d.target_language && d.prompt), {
    message: "Video dubbing takes no prompt",
    path: ["prompt"],
  });
export type SeedAudioRequest = z.infer<typeof SeedAudioSchema>;

export type SeedAudioMode =
  | "text-to-audio"
  | "video-to-audio"
  | "video-dubbing"
  | "audio-separation";

export function resolveSeedAudioMode(args: {
  video_url?: unknown;
  target_language?: unknown;
  audio_url?: unknown;
}): SeedAudioMode {
  if (args.audio_url) return "audio-separation";
  if (args.video_url && args.target_language) return "video-dubbing";
  if (args.video_url) return "video-to-audio";
  return "text-to-audio";
}

// ---------------------------------------------------------------------------
// Nano Banana 3 (Google): generate/edit, upscale, segment, layers
// ---------------------------------------------------------------------------

const NB3_RATIOS = [
  "auto",
  "1:1",
  "2:3",
  "3:2",
  "1:4",
  "4:1",
  "3:4",
  "4:3",
  "4:5",
  "5:4",
  "1:8",
  "8:1",
  "9:16",
  "16:9",
  "21:9",
] as const;

export type NanoBanana3Mode = "generate" | "upscale" | "segment" | "layers";

export function resolveNanoBanana3Mode(args: {
  mode?: unknown;
  objects?: unknown;
  marked_image_url?: unknown;
  num_layers?: unknown;
  layer_prompts?: unknown;
}): NanoBanana3Mode {
  if (typeof args.mode === "string") return args.mode as NanoBanana3Mode;
  if (args.objects || args.marked_image_url) return "segment";
  if (args.num_layers !== undefined || args.layer_prompts) return "layers";
  return "generate";
}

export const NanoBanana3ImageSchema = z
  .object({
    mode: z
      .enum(["generate", "upscale", "segment", "layers"])
      .optional()
      .describe(
        "generate (default; text-to-image or edit with image_input), upscale, segment (cut out objects) or layers (split into transparent layers). Auto: objects/marked_image_url -> segment, num_layers/layer_prompts -> layers",
      ),
    prompt: z
      .string()
      .min(1)
      .max(20000)
      .optional()
      .describe(
        "generate: required. layers: optional (max 2000) which elements to separate. segment: optional extra cutout instructions (max 500)",
      ),
    image_input: z
      .array(httpUrl)
      .min(1)
      .max(14)
      .optional()
      .describe(
        "generate: up to 14 reference/edit images (10 objects + 4 characters). Refer to them as 'Image 2' etc.",
      ),
    image_url: httpUrl
      .optional()
      .describe("upscale/segment/layers: the single source image (PNG/JPEG)"),
    aspect_ratio: z
      .enum(NB3_RATIOS)
      .optional()
      .describe("generate/layers: aspect ratio (default auto)"),
    resolution: z
      .enum(["1K", "2K", "4K", "8K"])
      .optional()
      .describe(
        "Output tier: 1K (default), 2K, 4K, 8K. Upscale: 2K (default), 4K, 8K",
      ),
    background: z
      .enum(["auto", "transparent", "opaque"])
      .optional()
      .describe(
        "generate: transparent = subject on alpha background (PNG/WebP)",
      ),
    video_url: httpUrl
      .optional()
      .describe(
        "generate: YouTube or MP4/MOV/WebM video as extra context (max 10 min)",
      ),
    mask_url: httpUrl
      .optional()
      .describe(
        "generate: PNG mask for the first image_input (white = edit, black = keep)",
      ),
    output_format: z
      .enum(["auto", "png", "jpeg", "jpg", "webp"])
      .optional()
      .describe("generate/upscale: output format (default auto)"),
    num_layers: z
      .union([z.number().int().min(3).max(6), z.literal("auto")])
      .optional()
      .describe("layers: 3-6 layers incl. background, or auto (default)"),
    layer_prompts: z
      .array(z.string().min(1).max(500))
      .min(3)
      .max(6)
      .optional()
      .describe("layers: 3-6 descriptions, first = background"),
    objects: z
      .array(z.string().min(1).max(200))
      .min(1)
      .max(6)
      .optional()
      .describe("segment: 1-6 objects to cut out, one transparent PNG each"),
    marked_image_url: httpUrl
      .optional()
      .describe(
        "segment: copy of image_url with the target marked by a red box/circle",
      ),
    placement: z
      .enum(["original", "centered"])
      .optional()
      .describe("segment: original position (default) or centered tight crop"),
    callBackUrl,
  })
  .superRefine((d, ctx) => {
    const mode = resolveNanoBanana3Mode(d);
    const fail = (message: string, path: string) =>
      ctx.addIssue({ code: "custom", message, path: [path] });
    if (mode === "generate") {
      if (!d.prompt) fail("prompt is required to generate or edit", "prompt");
      if (d.mask_url) {
        if (!d.image_input) fail("mask_url needs image_input", "mask_url");
        if (d.image_input && d.image_input.length > 13)
          fail("With mask_url at most 13 images", "image_input");
        if (d.aspect_ratio && d.aspect_ratio !== "auto")
          fail("mask_url needs aspect_ratio auto", "aspect_ratio");
        if (d.background && d.background !== "auto")
          fail("mask_url cannot be combined with background", "background");
        if (d.video_url)
          fail("mask_url cannot be combined with video_url", "video_url");
      }
      return;
    }
    if (!d.image_url) fail(`${mode} needs image_url`, "image_url");
    if (mode === "upscale" && d.resolution === "1K")
      fail("Upscale resolution is 2K, 4K or 8K", "resolution");
    if (mode === "segment") {
      if (!d.objects && !d.marked_image_url)
        fail("segment needs objects or marked_image_url", "objects");
      if (d.prompt && d.prompt.length > 500)
        fail("segment prompt is max 500 chars", "prompt");
    }
    if (mode === "layers") {
      if (d.prompt && d.prompt.length > 2000)
        fail("layers prompt is max 2000 chars", "prompt");
      if (
        d.layer_prompts &&
        typeof d.num_layers === "number" &&
        d.num_layers !== d.layer_prompts.length
      )
        fail("num_layers must be auto or match layer_prompts", "num_layers");
    }
  });
export type NanoBanana3ImageRequest = z.infer<typeof NanoBanana3ImageSchema>;

// ---------------------------------------------------------------------------
// Seedream 5.5 (ByteDance)
// ---------------------------------------------------------------------------

const SEEDREAM55_RATIOS = [
  "1:1",
  "4:3",
  "3:4",
  "16:9",
  "9:16",
  "2:3",
  "3:2",
  "21:9",
] as const;

export type Seedream55Mode =
  | "text-to-image"
  | "image-to-image"
  | "layer-decomposition";

export function resolveSeedream55Mode(args: {
  image_url?: unknown;
  image_urls?: unknown;
}): Seedream55Mode {
  if (args.image_url) return "layer-decomposition";
  if (Array.isArray(args.image_urls) && args.image_urls.length > 0)
    return "image-to-image";
  return "text-to-image";
}

export const Seedream55ImageSchema = z
  .object({
    prompt: z
      .string()
      .max(5000)
      .optional()
      .describe(
        "Prompt (5-5000 chars). Required for text-to-image and editing; optional for layers (max 2000, may use <bbox>x1 y1 x2 y2</bbox>)",
      ),
    image_urls: z
      .array(httpUrl)
      .min(1)
      .max(10)
      .optional()
      .describe(
        "1-10 images -> image-to-image editing (JPEG/PNG/WEBP, max 10MB)",
      ),
    image_url: httpUrl
      .optional()
      .describe("One image -> layer decomposition into transparent PNG layers"),
    aspect_ratio: z
      .enum([...SEEDREAM55_RATIOS, "auto"])
      .optional()
      .describe(
        "Aspect ratio. Text-to-image default 1:1; editing default auto",
      ),
    size: z
      .enum(["1K", "1.5K", "2K", "3K", "auto"])
      .optional()
      .describe(
        "1K, 1.5K, 2K (default), 3K (not for layers); auto only for layers",
      ),
    output_format: z
      .enum(["png", "jpeg"])
      .optional()
      .describe("png (default) or jpeg; layers: format of the base image only"),
    background: z
      .enum(["auto", "transparent", "opaque"])
      .optional()
      .describe("Generation/editing: transparent needs png"),
    max_images: z
      .number()
      .int()
      .min(2)
      .max(100)
      .optional()
      .describe("Layers: max outputs incl. base image (default 30)"),
    text_recognition: z
      .boolean()
      .optional()
      .describe("Layers: recognize text in layers (default false)"),
    nsfw_checker: z.boolean().optional(),
    callBackUrl,
  })
  .superRefine((d, ctx) => {
    const mode = resolveSeedream55Mode(d);
    const fail = (message: string, path: string) =>
      ctx.addIssue({ code: "custom", message, path: [path] });
    if (d.image_url && d.image_urls)
      fail(
        "Use image_urls (edit) or image_url (layers), not both",
        "image_url",
      );
    if (mode !== "layer-decomposition") {
      if (!d.prompt || d.prompt.length < 5)
        fail("prompt (5-5000 chars) is required", "prompt");
      if (d.size === "auto") fail("size auto is only for layers", "size");
      if (d.background === "transparent" && d.output_format === "jpeg")
        fail("transparent background needs output_format png", "background");
      if (d.max_images !== undefined || d.text_recognition !== undefined)
        fail("max_images/text_recognition are only for layers", "max_images");
    }
    if (mode === "text-to-image" && d.aspect_ratio === "auto")
      fail("text-to-image needs a fixed aspect_ratio", "aspect_ratio");
    if (
      mode === "image-to-image" &&
      d.size === "3K" &&
      (!d.aspect_ratio || d.aspect_ratio === "auto")
    )
      fail("size 3K needs a fixed aspect_ratio", "aspect_ratio");
    if (mode === "layer-decomposition") {
      if (d.size === "3K") fail("Layers support auto, 1K, 1.5K or 2K", "size");
      if (d.prompt && d.prompt.length > 2000)
        fail("Layers prompt is max 2000 chars", "prompt");
      if (d.aspect_ratio || d.background)
        fail("Layers take no aspect_ratio or background", "aspect_ratio");
    }
  });
export type Seedream55ImageRequest = z.infer<typeof Seedream55ImageSchema>;

// ---------------------------------------------------------------------------
// Kling Image 4.0 (image + long image)
// ---------------------------------------------------------------------------

export const KlingImageSchema = z
  .object({
    prompt: z
      .string()
      .min(1)
      .max(20000)
      .describe(
        "Prompt. Refer to images as @image_1, @image_2 and elements as @name; put rendered text in quotes. Long image webpage: @style / @subject",
      ),
    image_urls: z
      .array(httpUrl)
      .min(1)
      .max(10)
      .optional()
      .describe(
        "Reference images (jpg/png, max 20MB). Long image ecommerce: 1-3 product images",
      ),
    elements: z
      .array(
        z.object({
          name: z
            .string()
            .min(1)
            .max(20)
            .regex(/^[\p{Script=Han}A-Za-z0-9_]+$/u, "letters, digits, _ only"),
          image_urls: z.array(httpUrl).min(2).max(4),
          tag: z
            .enum([
              "character",
              "animal",
              "prop",
              "costume",
              "scene",
              "effect",
              "others",
            ])
            .optional(),
          description: z.string().max(100).optional(),
        }),
      )
      .min(1)
      .max(10)
      .optional()
      .describe(
        "Subjects (2-4 views each) referenced as @name; images + elements <= 10",
      ),
    mode: z
      .enum(["default", "series"])
      .optional()
      .describe("default (1-9 images) or series (coherent set of 2-10 images)"),
    count: z
      .number()
      .int()
      .min(1)
      .max(10)
      .optional()
      .describe("Number of images (default 1; series 2-10)"),
    aspect_ratio: z
      .enum(["auto", "9:16", "2:3", "3:4", "1:1", "4:3", "3:2", "16:9", "21:9"])
      .optional()
      .describe("Aspect ratio (default auto)"),
    resolution: z
      .enum(["1k", "2k", "4k", "8k"])
      .optional()
      .describe("Image: 2k (default), 4k, 8k. Long image: 1k or 2k (default)"),
    skill: z
      .enum(["ecommerce", "webpage"])
      .optional()
      .describe(
        "Set to make ONE long image: ecommerce = product detail page (needs image_urls), webpage = web page design",
      ),
    length: z
      .enum(["short", "medium", "long"])
      .optional()
      .describe("Long image ecommerce: number of sections (default medium)"),
    style_image: httpUrl
      .optional()
      .describe("Long image webpage: style reference (@style)"),
    subject_image: httpUrl
      .optional()
      .describe("Long image webpage: subject reference (@subject)"),
    callBackUrl,
  })
  .superRefine((d, ctx) => {
    const fail = (message: string, path: string) =>
      ctx.addIssue({ code: "custom", message, path: [path] });
    if (d.skill) {
      if (d.elements || d.mode || d.count || d.aspect_ratio)
        fail(
          "Long images take no elements, mode, count or aspect_ratio",
          "skill",
        );
      if (d.resolution && d.resolution !== "1k" && d.resolution !== "2k")
        fail("Long image resolution is 1k or 2k", "resolution");
      if (d.skill === "ecommerce") {
        if (!d.image_urls || d.image_urls.length > 3)
          fail("ecommerce needs 1-3 image_urls", "image_urls");
        if (d.style_image || d.subject_image)
          fail("style_image/subject_image are only for webpage", "style_image");
      } else {
        if (d.image_urls) fail("webpage takes no image_urls", "image_urls");
        if (d.length) fail("length is only for ecommerce", "length");
      }
      return;
    }
    if (d.length || d.style_image || d.subject_image)
      fail("length/style_image/subject_image need skill", "skill");
    if (d.resolution === "1k")
      fail("Image resolution is 2k, 4k or 8k", "resolution");
    if ((d.image_urls?.length ?? 0) + (d.elements?.length ?? 0) > 10)
      fail("image_urls + elements must be 10 or fewer", "elements");
    if (d.mode === "series" && (d.count === undefined || d.count < 2))
      fail("series needs count 2-10", "count");
    if (d.mode !== "series" && d.count !== undefined && d.count > 9)
      fail("count is 1-9 outside series mode", "count");
  });
export type KlingImageRequest = z.infer<typeof KlingImageSchema>;

// ---------------------------------------------------------------------------
// LTX 2.5 (Fast / Pro)
// ---------------------------------------------------------------------------

export type LtxMode = "text-to-video" | "image-to-video" | "audio-to-video";

export function resolveLtxMode(args: {
  audio_url?: unknown;
  image_url?: unknown;
}): LtxMode {
  if (args.audio_url) return "audio-to-video";
  if (args.image_url) return "image-to-video";
  return "text-to-video";
}

export const LtxVideoSchema = z
  .object({
    prompt: z
      .string()
      .min(1)
      .max(5000)
      .describe(
        'Scene, action, camera and sound. Text in quotes is spoken. Use "Shot 1: ... Shot 2: ..." for multi-shot',
      ),
    tier: z
      .enum(["fast", "pro"])
      .default("fast")
      .optional()
      .describe(
        "fast (default; up to 20s, 1440p, audio-to-video) or pro (6-10s, 720p/1080p)",
      ),
    image_url: httpUrl
      .optional()
      .describe("First frame -> image-to-video (sets the aspect ratio)"),
    audio_url: httpUrl
      .optional()
      .describe(
        "Fast only: soundtrack -> audio-to-video (e.g. talking portrait with image_url). Video length follows the audio",
      ),
    resolution: z
      .enum(["720p", "1080p", "1440p"])
      .optional()
      .describe("720p, 1080p (default), 1440p (fast only)"),
    fps: z
      .union([z.literal(24), z.literal(25), z.literal(48), z.literal(50)])
      .optional()
      .describe("24 (default), 25, 48, 50. 48/50 fps limit duration to 10s"),
    duration: z
      .number()
      .min(2)
      .max(20)
      .optional()
      .describe(
        "Seconds: 6-20 in steps of 2 (default 10; pro 6/8/10). Audio-to-video: 2-20, default = audio length",
      ),
    aspect_ratio: z
      .enum(["16:9", "9:16", "1:1", "3:2", "2:3"])
      .optional()
      .describe("Text-to-video only (default 16:9)"),
    seed: z.number().int().min(0).max(2147483647).optional(),
    callBackUrl,
  })
  .superRefine((d, ctx) => {
    const fail = (message: string, path: string) =>
      ctx.addIssue({ code: "custom", message, path: [path] });
    const mode = resolveLtxMode(d);
    const pro = d.tier === "pro";
    if (pro && mode === "audio-to-video")
      fail("audio-to-video is only available with tier fast", "audio_url");
    if (pro && d.resolution === "1440p")
      fail("pro supports 720p or 1080p", "resolution");
    if (mode !== "text-to-video" && d.aspect_ratio)
      fail("aspect_ratio is only for text-to-video", "aspect_ratio");
    const limited =
      pro || d.resolution === "1440p" || d.fps === 48 || d.fps === 50;
    if (d.duration !== undefined) {
      if (mode !== "audio-to-video") {
        if (
          !Number.isInteger(d.duration) ||
          d.duration % 2 !== 0 ||
          d.duration < 6
        )
          fail("duration is 6, 8, 10, ... 20", "duration");
      }
      if (limited && d.duration > 10)
        fail("Max 10s with pro, 1440p or 48/50 fps", "duration");
    }
  });
export type LtxVideoRequest = z.infer<typeof LtxVideoSchema>;

// ---------------------------------------------------------------------------
// Talking avatars: LongCat Avatar 1.6, OmniHuman 2.0
// ---------------------------------------------------------------------------

export const LongcatAvatarSchema = z.object({
  image_url: httpUrl.describe(
    "One speaking subject (person, cartoon or 3D); JPG/PNG/WEBP, min 256px",
  ),
  audio_url: httpUrl.describe(
    "Speech audio, 1-180s; the video is as long as the audio",
  ),
  prompt: z
    .string()
    .max(2000)
    .optional()
    .describe("Optional expression/motion direction (English recommended)"),
  resolution: z
    .enum(["480p", "720p"])
    .optional()
    .describe("480p or 720p (default)"),
  seed: z.number().int().min(0).max(2147483647).optional(),
  nsfw_checker: z.boolean().optional(),
  callBackUrl,
});
export type LongcatAvatarRequest = z.infer<typeof LongcatAvatarSchema>;

export const OmniHuman2VideoSchema = z.object({
  image_url: httpUrl.describe(
    "One portrait/character image (jpeg/png/webp..., <30MB, ratio 0.4-2.5, 300-6000px)",
  ),
  audio_url: httpUrl.describe("Driving audio, 4-300s, wav or mp3, <15MB"),
  prompt: z
    .string()
    .max(300)
    .optional()
    .describe("Optional direction (zh, en, ja, ko, es-MX, id)"),
  enable_watermark: z
    .boolean()
    .optional()
    .describe(
      "Kie.ai default is true (adds a watermark); set false to remove it",
    ),
  callBackUrl,
});
export type OmniHuman2VideoRequest = z.infer<typeof OmniHuman2VideoSchema>;

// ---------------------------------------------------------------------------
// HappyWan (video / video prime)
// ---------------------------------------------------------------------------

export const HappywanVideoSchema = z
  .object({
    prompt: z
      .string()
      .max(20000)
      .optional()
      .describe(
        "Prompt; refer to media as Image1, Video1, Audio1 in array order. Required unless media is given",
      ),
    tier: z
      .enum(["standard", "prime"])
      .default("standard")
      .optional()
      .describe(
        "standard (happywan/video, default) or prime (happywan/video-prime)",
      ),
    first_frame_url: httpUrl
      .optional()
      .describe("Start frame (not with reference_*)"),
    last_frame_url: httpUrl
      .optional()
      .describe("End frame (not with reference_*)"),
    reference_image_urls: z.array(httpUrl).min(1).max(50).optional(),
    reference_video_urls: z
      .array(httpUrl)
      .min(1)
      .max(10)
      .optional()
      .describe("MP4/MOV, 2-45s each, total <=45s; needed for edit/extend"),
    reference_audio_urls: z
      .array(httpUrl)
      .min(1)
      .max(10)
      .optional()
      .describe("MP3/WAV, 2-45s each, total <=45s"),
    reference_task_type: z
      .enum(["auto", "reference", "edit", "extend"])
      .optional()
      .describe("auto (default), reference, edit (duration -1), extend"),
    resolution: z
      .enum(["480P", "720P", "1080P"])
      .optional()
      .describe("Default 1080P"),
    aspect_ratio: z
      .enum(["adaptive", "21:9", "16:9", "4:3", "1:1", "3:4", "9:16"])
      .optional()
      .describe("Default adaptive"),
    duration: z
      .number()
      .int()
      .min(-1)
      .max(45)
      .refine((v) => v === -1 || v >= 2, "duration is -1 (auto) or 2-45")
      .optional()
      .describe("-1 = model picks (default), or 2-45 seconds"),
    audio: z.boolean().optional().describe("Generate audio (default true)"),
    output_format: z.enum(["mp4", "mov"]).optional(),
    return_last_frame: z.boolean().optional(),
    nsfw_checker: z.boolean().optional(),
    callBackUrl,
  })
  .superRefine((d, ctx) => {
    const fail = (message: string, path: string) =>
      ctx.addIssue({ code: "custom", message, path: [path] });
    const hasFrames = !!(d.first_frame_url || d.last_frame_url);
    const hasRefs = !!(
      d.reference_image_urls ||
      d.reference_video_urls ||
      d.reference_audio_urls
    );
    if (hasFrames && hasRefs)
      fail(
        "first/last frame cannot be combined with reference_*",
        "first_frame_url",
      );
    if (!d.prompt && !hasFrames && !hasRefs)
      fail("prompt is required without image/video/audio input", "prompt");
    const t = d.reference_task_type;
    if (t === "edit" || t === "extend") {
      if (!d.reference_video_urls)
        fail(`${t} needs reference_video_urls`, "reference_video_urls");
      if (d.aspect_ratio && d.aspect_ratio !== "adaptive")
        fail(`${t} needs aspect_ratio adaptive`, "aspect_ratio");
    }
    if (t === "edit" && d.duration !== undefined && d.duration !== -1)
      fail("edit needs duration -1", "duration");
  });
export type HappywanVideoRequest = z.infer<typeof HappywanVideoSchema>;

// ---------------------------------------------------------------------------
// Grok Imagine Video 1.5 Preview + Video Extend
// ---------------------------------------------------------------------------

export const GrokImagineVideoSchema = z
  .object({
    prompt: z
      .string()
      .min(1)
      .max(4096)
      .optional()
      .describe(
        "1.5 Preview: optional, refer to the image as @image1. Extend: required continuation instructions",
      ),
    image_url: httpUrl
      .optional()
      .describe("1.5 Preview: required source image (jpeg/png/webp, max 20MB)"),
    aspect_ratio: z
      .enum(["auto", "1:1", "16:9", "9:16", "4:3", "3:4", "3:2", "2:3"])
      .optional()
      .describe("1.5 Preview: default auto"),
    resolution: z
      .enum(["480p", "720p", "1080p"])
      .optional()
      .describe("1.5 Preview: 480p (default), 720p, 1080p"),
    duration: z
      .number()
      .int()
      .min(1)
      .max(15)
      .optional()
      .describe("1.5 Preview: 1-15 seconds (default 8)"),
    first_frame_url: httpUrl.optional(),
    last_frame_url: httpUrl.optional(),
    loop_url: httpUrl
      .optional()
      .describe("Seamless loop image used as start and end frame"),
    keyframes: z
      .array(
        z.object({
          url: httpUrl,
          timestamp_s: z.number().int().min(1),
        }),
      )
      .min(1)
      .max(4)
      .optional()
      .describe("Up to 4 keyframes inside the clip (timestamp_s < duration)"),
    enable_audio: z.boolean().optional(),
    nsfw_checker: z.boolean().optional(),
    task_id: z
      .string()
      .min(1)
      .max(100)
      .optional()
      .describe(
        "Extend mode: a successful grok_imagine text/image-to-video task_id (Kie.ai videos only)",
      ),
    extend_at: z
      .number()
      .min(2)
      .optional()
      .describe(
        "Extend: second in the source video where the extension starts (default 2)",
      ),
    extend_times: z
      .union([z.literal(6), z.literal(10)])
      .optional()
      .describe("Extend: seconds to add, 6 (default) or 10"),
    callBackUrl,
  })
  .superRefine((d, ctx) => {
    const fail = (message: string, path: string) =>
      ctx.addIssue({ code: "custom", message, path: [path] });
    if (d.task_id) {
      if (!d.prompt) fail("Extend needs a prompt", "prompt");
      if (d.image_url || d.keyframes || d.loop_url || d.first_frame_url)
        fail(
          "Extend takes only task_id, prompt, extend_at, extend_times",
          "task_id",
        );
      return;
    }
    if (!d.image_url)
      fail("image_url is required (or task_id to extend)", "image_url");
    if (d.loop_url && (d.first_frame_url || d.last_frame_url))
      fail("loop_url cannot be combined with first/last frame", "loop_url");
    const duration = d.duration ?? 8;
    for (const keyframe of d.keyframes ?? [])
      if (keyframe.timestamp_s >= duration)
        fail("keyframe timestamp_s must be below duration", "keyframes");
  });
export type GrokImagineVideoRequest = z.infer<typeof GrokImagineVideoSchema>;

// ---------------------------------------------------------------------------
// GPT Image 2.6 (Flare / Sunburst / Economy)
// ---------------------------------------------------------------------------

const GPT26_RATIOS = [
  "auto",
  "1:1",
  "3:2",
  "2:3",
  "4:3",
  "3:4",
  "5:4",
  "4:5",
  "16:9",
  "9:16",
  "2:1",
  "1:2",
  "21:9",
  "9:21",
  "3:1",
  "1:3",
] as const;
const GPT26_ECONOMY_RATIOS = [
  "auto",
  "1:1",
  "16:9",
  "9:16",
  "3:2",
  "2:3",
  "21:9",
  "4:3",
];
const GPT26_ECONOMY_FRAMES = [4, 9, 16, 25, 36, 64];

export const GptImage26Schema = z
  .object({
    variant: z
      .enum(["flare", "sunburst", "economy"])
      .default("flare")
      .optional()
      .describe(
        "flare (default), sunburst, or economy (cheap, 1K only, png/gif)",
      ),
    prompt: z
      .string()
      .min(1)
      .max(32000)
      .describe(
        "Prompt (max 32000; economy 20000). Put text to render in quotes",
      ),
    input_urls: z
      .array(httpUrl)
      .min(1)
      .max(16)
      .optional()
      .describe("1-16 reference images -> image-to-image (JPEG/PNG/WebP)"),
    mask_url: httpUrl
      .optional()
      .describe(
        "Flare/Sunburst edit: inpaint mask (not with markup, gif or svg)",
      ),
    markup: httpUrl
      .optional()
      .describe(
        "Flare/Sunburst edit: transparent PNG drawn over the first image",
      ),
    aspect_ratio: z.enum(GPT26_RATIOS).optional().describe("Default auto"),
    resolution: z
      .enum(["1K", "2K", "4K"])
      .optional()
      .describe("Flare/Sunburst: 1K (default), 2K, 4K"),
    quality: z
      .enum(["low", "medium", "high", "xhigh", "max", "auto"])
      .optional()
      .describe("Flare/Sunburst: default medium"),
    background: z
      .enum(["transparent", "opaque", "auto"])
      .optional()
      .describe("transparent needs png, webp or gif"),
    output_format: z
      .enum(["png", "jpeg", "webp", "gif", "svg"])
      .optional()
      .describe(
        "png (default), jpeg, webp, gif (animated sprite), svg. Economy: png or gif (text-to-image)",
      ),
    complexity: z.enum(["low", "medium", "high"]).optional(),
    moderation: z.enum(["auto", "low"]).optional(),
    output_compression: z
      .number()
      .int()
      .min(0)
      .max(100)
      .optional()
      .describe("jpeg/webp only"),
    size: z
      .string()
      .regex(/^(auto|\d+x\d+)$/)
      .optional()
      .describe(
        "GIF text-to-image only: per-frame WxH (multiples of 16) or auto (512x512)",
      ),
    frame_count: z
      .number()
      .int()
      .min(2)
      .max(64)
      .optional()
      .describe(
        "GIF only: Flare/Sunburst 2-16 (default 9); economy 4, 9, 16, 25, 36 or 64",
      ),
    frame_duration_ms: z
      .number()
      .int()
      .min(20)
      .max(2000)
      .optional()
      .describe("GIF only: 20-2000 ms per frame (default 200)"),
    svg_model: z
      .enum(["gpt-6-sol", "gpt-5.6-luna", "gpt-5.6-terra"])
      .optional()
      .describe(
        "SVG only: text model that writes the SVG (default gpt-5.6-luna)",
      ),
    callBackUrl,
  })
  .superRefine((d, ctx) => {
    const fail = (message: string, path: string) =>
      ctx.addIssue({ code: "custom", message, path: [path] });
    const format = d.output_format ?? "png";
    const edit = !!d.input_urls;
    if (format !== "gif" && (d.size || d.frame_count || d.frame_duration_ms))
      fail(
        "size/frame_count/frame_duration_ms need output_format gif",
        "output_format",
      );
    if (d.variant === "economy") {
      if (d.prompt.length > 20000)
        fail("Economy prompt is max 20000 chars", "prompt");
      if (d.aspect_ratio && !GPT26_ECONOMY_RATIOS.includes(d.aspect_ratio))
        fail(
          `Economy aspect_ratio is one of ${GPT26_ECONOMY_RATIOS.join(", ")}`,
          "aspect_ratio",
        );
      if (format !== "png" && !(format === "gif" && !edit))
        fail("Economy outputs png (gif for text-to-image)", "output_format");
      if (d.frame_count && !GPT26_ECONOMY_FRAMES.includes(d.frame_count))
        fail("Economy frame_count is 4, 9, 16, 25, 36 or 64", "frame_count");
      for (const key of [
        "mask_url",
        "markup",
        "resolution",
        "quality",
        "complexity",
        "moderation",
        "output_compression",
        "size",
        "svg_model",
      ] as const)
        if (d[key] !== undefined) fail(`Economy does not support ${key}`, key);
      return;
    }
    if (d.frame_count && d.frame_count > 16)
      fail("frame_count is 2-16", "frame_count");
    if (d.size && edit) fail("size is only for text-to-image GIFs", "size");
    if ((d.mask_url || d.markup) && !edit)
      fail("mask_url/markup need input_urls", "mask_url");
    if (d.mask_url && d.markup)
      fail("Use mask_url or markup, not both", "markup");
    if (d.mask_url && (format === "gif" || format === "svg"))
      fail("mask_url does not work with gif or svg", "mask_url");
    if (
      d.output_compression !== undefined &&
      format !== "jpeg" &&
      format !== "webp"
    )
      fail("output_compression is only for jpeg/webp", "output_compression");
    if (d.svg_model && format !== "svg")
      fail("svg_model needs output_format svg", "svg_model");
    if (
      d.background === "transparent" &&
      (format === "jpeg" || format === "svg")
    )
      fail("transparent background needs png, webp or gif", "background");
  });
export type GptImage26Request = z.infer<typeof GptImage26Schema>;

// ---------------------------------------------------------------------------
// MiniMax H3 Image
// ---------------------------------------------------------------------------

export const MinimaxH3ImageSchema = z
  .object({
    prompt: z
      .string()
      .min(1)
      .max(5000)
      .describe(
        "Prompt (zh/en). Editing: refer to images as <Picture 1>, <Picture 2>",
      ),
    image_urls: z
      .array(httpUrl)
      .min(1)
      .max(16)
      .optional()
      .describe("1-16 images -> image editing (JPG/PNG/WEBP/HEIC/BMP, <=20MB)"),
    aspect_ratio: z
      .enum([
        "auto",
        "1:1",
        "5:4",
        "4:3",
        "3:2",
        "16:9",
        "21:9",
        "4:5",
        "3:4",
        "2:3",
        "9:16",
      ])
      .optional()
      .describe("Default auto (not with width/height)"),
    resolution: z
      .enum(["1K", "2K", "4K"])
      .optional()
      .describe("1K, 2K (default), 4K (not with width/height)"),
    width: z
      .number()
      .int()
      .min(1)
      .max(8192)
      .optional()
      .describe("Custom size; set with height"),
    height: z
      .number()
      .int()
      .min(1)
      .max(8192)
      .optional()
      .describe("Custom size; set with width"),
    seed: z.number().int().min(0).max(2147483647).optional(),
    expand_prompt: z
      .boolean()
      .optional()
      .describe("Rewrite the prompt into detailed English (default true)"),
    output_format: z.enum(["png", "jpeg"]).optional(),
    callBackUrl,
  })
  .superRefine((d, ctx) => {
    const fail = (message: string, path: string) =>
      ctx.addIssue({ code: "custom", message, path: [path] });
    const custom = d.width !== undefined || d.height !== undefined;
    if (!custom) return;
    if (d.width === undefined || d.height === undefined)
      fail("Set width and height together", "width");
    else {
      const pixels = d.width * d.height;
      const ratio = d.width / d.height;
      if (pixels < 655360 || pixels > 20000000)
        fail("width x height must be 655,360-20,000,000 pixels", "width");
      if (ratio < 1 / 3 || ratio > 3)
        fail("Aspect ratio must be between 1:3 and 3:1", "width");
    }
    if (d.resolution || d.aspect_ratio)
      fail(
        "width/height cannot be combined with resolution or aspect_ratio",
        "resolution",
      );
  });
export type MinimaxH3ImageRequest = z.infer<typeof MinimaxH3ImageSchema>;

// ---------------------------------------------------------------------------
// ElevenLabs Text to Speech V4 / V4 Turbo
// ---------------------------------------------------------------------------

export const ElevenlabsTtsV4Schema = z
  .object({
    turbo: z
      .boolean()
      .optional()
      .describe(
        "true = Eleven v4 Turbo (low latency); default false = Eleven v4",
      ),
    text: z
      .string()
      .min(1)
      .max(10000)
      .optional()
      .describe(
        "Text to speak (max 10000). Audio tags like [laughs], [whispers] work",
      ),
    voice: z
      .string()
      .min(1)
      .optional()
      .describe(
        "Voice name or ID: Adam, Alice, Bill, Brian, Callum, Charlie, Chris, Daniel, Eric, George, Harry, Jessica, Laura, Liam, Lily, Matilda, River, Roger, Sarah, Will",
      ),
    dialogue: z
      .array(
        z.object({
          text: z.string().min(1).max(10000),
          voice: z.string().min(1),
        }),
      )
      .min(1)
      .optional()
      .describe(
        "Multi-voice dialogue instead of text+voice; combined text <= 10000",
      ),
    stability: z
      .number()
      .min(0)
      .max(1)
      .optional()
      .describe("0-1 (default 0.5)"),
    similarity_boost: z
      .number()
      .min(0)
      .max(1)
      .optional()
      .describe("0-1 (default 0.75)"),
    language_code: z
      .string()
      .regex(/^[a-z]{2,3}$/)
      .optional()
      .describe("ISO code like de, en, fr; omit for auto-detect"),
    audio_effects: z
      .object({
        filter_preset_id: z
          .enum([
            "old_radio",
            "robot",
            "cheap_microphone",
            "phone",
            "low_quality_phone",
            "bright_phone",
          ])
          .optional(),
        background_noise_id: z
          .enum(["call_center", "cafe", "city", "keyboard"])
          .optional(),
        environment_id: z
          .enum([
            "small_room",
            "big_room",
            "hall",
            "tunnel",
            "street",
            "valley",
            "forest",
          ])
          .optional(),
        distance: z.number().min(0).max(1).optional(),
        send_level: z.number().min(0).max(1).optional(),
        pan: z.number().min(-1).max(1).optional(),
      })
      .optional()
      .describe(
        "Free audio effects: filter, background noise, room, distance, pan",
      ),
    callBackUrl,
  })
  .refine((d) => !!d.dialogue || (!!d.text && !!d.voice), {
    message: "Send text + voice, or dialogue",
    path: ["text"],
  })
  .refine(
    (d) =>
      !d.dialogue ||
      d.dialogue.reduce((n, item) => n + item.text.length, 0) <= 10000,
    {
      message: "Combined dialogue text must be 10000 chars or fewer",
      path: ["dialogue"],
    },
  );
export type ElevenlabsTtsV4Request = z.infer<typeof ElevenlabsTtsV4Schema>;

// ---------------------------------------------------------------------------
// NVIDIA Nemotron 3.5 Transcribe
// ---------------------------------------------------------------------------

export const NemotronTranscribeSchema = z
  .object({
    audio_url: httpUrl.describe(
      "Public audio or video URL (MP3, WAV, M4A, FLAC, OGG, WEBM, MP4, MOV), <=60 min, <=200MB",
    ),
    timestamps: z
      .boolean()
      .optional()
      .describe(
        "Word timestamps and speaker labels (not with target_language)",
      ),
    target_language: z
      .enum([
        "en",
        "zh",
        "ja",
        "ko",
        "fr",
        "de",
        "es",
        "pt",
        "it",
        "ru",
        "nl",
        "pl",
        "cs",
        "sk",
        "hi",
        "bg",
        "hr",
        "da",
        "et",
        "fi",
        "hu",
        "lv",
        "lt",
        "ro",
        "sl",
        "sv",
        "th",
        "uk",
        "ar",
        "el",
        "he",
        "mt",
      ])
      .optional()
      .describe("Translate the transcript (to or from English works best)"),
    callBackUrl,
  })
  .refine((d) => !(d.timestamps && d.target_language), {
    message: "timestamps cannot be combined with target_language",
    path: ["timestamps"],
  });
export type NemotronTranscribeRequest = z.infer<
  typeof NemotronTranscribeSchema
>;

// ---------------------------------------------------------------------------
// Gemini Omni Flash 1.2 (+ extend)
// ---------------------------------------------------------------------------

export const GeminiOmniFlashSchema = z
  .object({
    prompt: z
      .string()
      .min(1)
      .max(20000)
      .describe("What happens (extend: what happens next)"),
    duration: z
      .number()
      .int()
      .min(3)
      .max(15)
      .optional()
      .describe(
        "Seconds: 3-15 (first+last frame 3-10, extend 3-10). Default 8; not with video_url",
      ),
    aspect_ratio: z
      .enum(["16:9", "9:16", "auto"])
      .optional()
      .describe("Default 16:9"),
    resolution: z
      .enum(["360p", "720p", "1080p", "4k"])
      .optional()
      .describe("Default 720p"),
    seeds: z.number().int().min(10000).max(99999).optional(),
    image_urls: z
      .array(httpUrl)
      .min(1)
      .max(6)
      .optional()
      .describe("Up to 6 reference images (extend: up to 3)"),
    character_ids: z
      .array(z.string().min(1))
      .min(1)
      .max(2)
      .optional()
      .describe("Up to 2 Gemini Omni character IDs"),
    first_frame_url: httpUrl.optional(),
    last_frame_url: httpUrl.optional().describe("Needs first_frame_url"),
    video_url: httpUrl
      .optional()
      .describe("Video to edit (MP4, <=15s); output follows its length"),
    task_id: z
      .string()
      .min(1)
      .optional()
      .describe(
        "Extend mode: a finished gemini_omni_flash_video task (360p/720p, <=15s) to continue",
      ),
    callBackUrl,
  })
  .superRefine((d, ctx) => {
    const fail = (message: string, path: string) =>
      ctx.addIssue({ code: "custom", message, path: [path] });
    if (d.task_id) {
      if (d.duration !== undefined && d.duration > 10)
        fail("Extend duration is 3-10", "duration");
      if (d.image_urls && d.image_urls.length > 3)
        fail("Extend takes up to 3 images", "image_urls");
      for (const key of [
        "aspect_ratio",
        "resolution",
        "seeds",
        "character_ids",
        "first_frame_url",
        "last_frame_url",
        "video_url",
      ] as const)
        if (d[key] !== undefined) fail(`Extend does not take ${key}`, key);
      return;
    }
    const frames = !!(d.first_frame_url || d.last_frame_url);
    if (d.last_frame_url && !d.first_frame_url)
      fail("last_frame_url needs first_frame_url", "last_frame_url");
    if (frames && (d.image_urls || d.character_ids || d.video_url))
      fail(
        "Frames cannot be combined with image_urls, character_ids or video_url",
        "first_frame_url",
      );
    if (d.video_url && d.duration !== undefined)
      fail("Video edit takes no duration", "duration");
    if (d.last_frame_url && d.duration !== undefined && d.duration > 10)
      fail("First+last frame duration is 3-10", "duration");
    if ((d.image_urls?.length ?? 0) + (d.video_url ? 2 : 0) > 7)
      fail(
        "Too many references: images + 2 for a video must be 7 or fewer",
        "image_urls",
      );
  });
export type GeminiOmniFlashRequest = z.infer<typeof GeminiOmniFlashSchema>;

// ---------------------------------------------------------------------------
// Seedance 2.5 Flash + Draft finalize
// ---------------------------------------------------------------------------

export const SeedanceFlashVideoSchema = z
  .object({
    prompt: z
      .string()
      .min(1)
      .max(20480)
      .optional()
      .describe("Prompt (required for text-to-video)"),
    first_frame_url: z
      .string()
      .min(1)
      .optional()
      .describe("Image URL or asset://id (not with references)"),
    last_frame_url: z
      .string()
      .min(1)
      .optional()
      .describe("Needs first_frame_url"),
    reference_image_urls: z.array(z.string().min(1)).min(1).max(10).optional(),
    reference_video_urls: z
      .array(z.string().min(1))
      .min(1)
      .max(5)
      .optional()
      .describe("480p/720p, 2-30s each, total <=30s"),
    reference_audio_urls: z.array(z.string().min(1)).min(1).max(5).optional(),
    omni_reference_task_type: z
      .enum(["auto", "reference", "edit", "extend"])
      .optional()
      .describe(
        "References only; edit/extend need aspect_ratio adaptive, edit needs duration -1",
      ),
    generate_audio: z.boolean().optional().describe("Default true"),
    resolution: z
      .enum(["480p", "720p", "1080p", "4k"])
      .optional()
      .describe(
        "Flash: 480p or 720p (default). Draft finalize: 1080p (default) or 4k",
      ),
    aspect_ratio: z
      .enum(["1:1", "4:3", "3:4", "16:9", "9:16", "21:9", "adaptive"])
      .optional()
      .describe("Default adaptive; frames only adaptive"),
    duration: z
      .number()
      .int()
      .min(-1)
      .max(30)
      .refine((v) => v === -1 || v >= 4, "duration is -1 (auto) or 4-30")
      .optional(),
    output_format: z.enum(["mp4", "mov"]).optional(),
    return_last_frame: z.boolean().optional(),
    web_search: z.boolean().optional(),
    nsfw_checker: z.boolean().optional(),
    draft_task_id: z
      .string()
      .min(1)
      .optional()
      .describe(
        "Draft finalize mode: task_id of a Seedance 2.5 draft (bytedance_seedance_video with draft) from the last 7 days -> render it in 1080p/4k",
      ),
    callBackUrl,
  })
  .superRefine((d, ctx) => {
    const fail = (message: string, path: string) =>
      ctx.addIssue({ code: "custom", message, path: [path] });
    if (d.draft_task_id) {
      if (d.resolution && d.resolution !== "1080p" && d.resolution !== "4k")
        fail("Draft finalize resolution is 1080p or 4k", "resolution");
      for (const key of [
        "prompt",
        "first_frame_url",
        "last_frame_url",
        "reference_image_urls",
        "reference_video_urls",
        "reference_audio_urls",
        "omni_reference_task_type",
        "generate_audio",
        "aspect_ratio",
        "duration",
        "web_search",
      ] as const)
        if (d[key] !== undefined)
          fail(`Draft finalize does not take ${key}`, key);
      return;
    }
    if (d.resolution === "1080p" || d.resolution === "4k")
      fail("Seedance 2.5 Flash is 480p or 720p", "resolution");
    const frames = !!(d.first_frame_url || d.last_frame_url);
    const refs = !!(
      d.reference_image_urls ||
      d.reference_video_urls ||
      d.reference_audio_urls
    );
    if (!d.prompt && !frames && !refs) fail("prompt is required", "prompt");
    if (d.last_frame_url && !d.first_frame_url)
      fail("last_frame_url needs first_frame_url", "last_frame_url");
    if (frames && refs)
      fail("Frames cannot be combined with references", "first_frame_url");
    if (frames && d.aspect_ratio && d.aspect_ratio !== "adaptive")
      fail("Frame mode only supports aspect_ratio adaptive", "aspect_ratio");
    if (d.omni_reference_task_type && !refs)
      fail(
        "omni_reference_task_type needs references",
        "omni_reference_task_type",
      );
    const t = d.omni_reference_task_type;
    if (
      (t === "edit" || t === "extend") &&
      d.aspect_ratio &&
      d.aspect_ratio !== "adaptive"
    )
      fail(`${t} needs aspect_ratio adaptive`, "aspect_ratio");
    if (t === "edit" && d.duration !== undefined && d.duration !== -1)
      fail("edit needs duration -1", "duration");
  });
export type SeedanceFlashVideoRequest = z.infer<
  typeof SeedanceFlashVideoSchema
>;

// ---------------------------------------------------------------------------
// 2026-12-24 round (docs.kie.ai/market, checked 2026-12-24)
// ---------------------------------------------------------------------------

/** Adds one issue per set key that the selected mode does not accept. */
function rejectKeys(
  data: Record<string, unknown>,
  keys: readonly string[],
  mode: string,
  fail: (message: string, path: string) => void,
) {
  for (const key of keys)
    if (data[key] !== undefined) fail(`${mode} does not take ${key}`, key);
}

// ---------------------------------------------------------------------------
// Muse Video 2.0
// ---------------------------------------------------------------------------

export type MuseVideoMode =
  | "text-to-video"
  | "reference-to-video"
  | "continue-video";

export function resolveMuseVideoMode(args: {
  previous_video?: unknown;
  reference_images?: unknown;
  reference_videos?: unknown;
  reference_audios?: unknown;
}): MuseVideoMode {
  if (args.previous_video) return "continue-video";
  return args.reference_images || args.reference_videos || args.reference_audios
    ? "reference-to-video"
    : "text-to-video";
}

export const MuseVideoSchema = z
  .object({
    prompt: z
      .string()
      .max(32000)
      .refine((v) => v.trim().length > 0, "prompt cannot be blank")
      .describe(
        'Video description. Refer to media as @Image1, @Video1, @Audio1 (case-sensitive, array order), e.g. "use @Image1 as the first frame". With previous_video describe only what happens next and call it "the previous video"',
      ),
    reference_images: z
      .array(httpUrl)
      .min(1)
      .max(20)
      .optional()
      .describe("Up to 20 images, mentioned as @Image1, @Image2 ..."),
    reference_videos: z
      .array(httpUrl)
      .min(1)
      .max(5)
      .optional()
      .describe("Up to 5 MP4/MOV, together <=30s, mentioned as @Video1 ..."),
    reference_audios: z
      .array(httpUrl)
      .min(1)
      .max(5)
      .optional()
      .describe("Up to 5 WAV/MP3/OGG/FLAC/M4A, mentioned as @Audio1 ..."),
    previous_video: httpUrl
      .optional()
      .describe(
        "Continue this shot; the result is a new clip, not the two clips joined",
      ),
    ratio: z
      .enum(["16:9", "9:16", "1:1", "4:3", "3:4", "21:9", "auto"])
      .optional()
      .describe("Aspect ratio (default 16:9; auto = model picks from prompt)"),
    duration: z
      .number()
      .int()
      .min(-1)
      .max(30)
      .refine((v) => v === -1 || v >= 4, "duration is -1 (auto) or 4-30")
      .optional()
      .describe("4-30 seconds, or -1 = model picks (default about 10)"),
    nsfw_checker: z.boolean().optional(),
    callBackUrl,
  })
  .superRefine((d, ctx) => {
    const available: Record<string, number> = {
      Image: d.reference_images?.length ?? 0,
      Video: d.reference_videos?.length ?? 0,
      Audio: d.reference_audios?.length ?? 0,
    };
    for (const [mention, kind, index] of d.prompt.matchAll(
      /@(Image|Video|Audio)(\d+)/g,
    ))
      if (Number(index) < 1 || Number(index) > available[kind])
        ctx.addIssue({
          code: "custom",
          message: `${mention} has no matching entry in reference_${kind.toLowerCase()}s`,
          path: ["prompt"],
        });
  });
export type MuseVideoRequest = z.infer<typeof MuseVideoSchema>;

// ---------------------------------------------------------------------------
// Seedance 2.6 + 2.6 Flash
// ---------------------------------------------------------------------------

const seedanceAsset = z
  .string()
  .regex(/^(https?|asset):\/\/.+/, "Must be an http(s) URL or asset://id");

export const Seedance26VideoSchema = z
  .object({
    prompt: z
      .string()
      .min(1)
      .max(20480)
      .optional()
      .describe("Prompt (required unless media is given)"),
    variant: z
      .enum(["standard", "flash"])
      .default("standard")
      .optional()
      .describe(
        "standard = Seedance 2.6 (up to 4k, 30 images, 10 videos, 10 audios); flash = Seedance 2.6 Flash (up to 1080p, 10 images, 5 videos, 5 audios)",
      ),
    first_frame_url: seedanceAsset
      .optional()
      .describe("Start frame: image URL or asset://id (not with reference_*)"),
    last_frame_url: seedanceAsset
      .optional()
      .describe("End frame, needs first_frame_url"),
    reference_image_urls: z
      .array(seedanceAsset)
      .min(1)
      .max(30)
      .optional()
      .describe("jpeg/png/webp: up to 30 (flash: 10)"),
    reference_video_urls: z
      .array(seedanceAsset)
      .min(1)
      .max(10)
      .optional()
      .describe("mp4/mov/mkv, 2-30s each, total <=30s: up to 10 (flash: 5)"),
    reference_audio_urls: z
      .array(seedanceAsset)
      .min(1)
      .max(10)
      .optional()
      .describe(
        "wav/mp3/aac/ogg, 2-30s each, total <=30s: up to 10 (flash: 5)",
      ),
    omni_reference_task_type: z
      .enum(["auto", "reference", "edit", "extend"])
      .optional()
      .describe(
        "References only. edit/extend change or continue the reference video; edit keeps its length (video 4-30s)",
      ),
    generate_audio: z.boolean().optional().describe("Default true"),
    resolution: z
      .enum(["720p", "1080p", "4k"])
      .optional()
      .describe("Default 720p; 4k only with variant standard"),
    aspect_ratio: z
      .enum(["1:1", "4:3", "3:4", "16:9", "9:16", "21:9", "adaptive"])
      .optional()
      .describe("Default adaptive"),
    duration: z
      .number()
      .int()
      .min(-1)
      .max(30)
      .refine((v) => v === -1 || v >= 4, "duration is -1 (auto) or 4-30")
      .optional()
      .describe("4-30 seconds (default 5), or -1 = model picks"),
    output_format: z.enum(["mp4", "mov"]).optional(),
    return_last_frame: z
      .boolean()
      .optional()
      .describe("Also return the last frame as JPEG (lastFrameUrl)"),
    web_search: z.boolean().optional(),
    nsfw_checker: z.boolean().optional(),
    callBackUrl,
  })
  .superRefine((d, ctx) => {
    const fail = (message: string, path: string) =>
      ctx.addIssue({ code: "custom", message, path: [path] });
    const frames = !!(d.first_frame_url || d.last_frame_url);
    const refs = !!(
      d.reference_image_urls ||
      d.reference_video_urls ||
      d.reference_audio_urls
    );
    if (d.variant === "flash") {
      if (d.resolution === "4k")
        fail("Seedance 2.6 Flash is 720p or 1080p", "resolution");
      for (const [key, max] of [
        ["reference_image_urls", 10],
        ["reference_video_urls", 5],
        ["reference_audio_urls", 5],
      ] as const)
        if ((d[key]?.length ?? 0) > max)
          fail(`Seedance 2.6 Flash takes at most ${max} ${key}`, key);
    }
    if (!d.prompt && !frames && !refs) fail("prompt is required", "prompt");
    if (d.last_frame_url && !d.first_frame_url)
      fail("last_frame_url needs first_frame_url", "last_frame_url");
    if (frames && refs)
      fail("Frames cannot be combined with references", "first_frame_url");
    const t = d.omni_reference_task_type;
    if (t && !refs)
      fail(
        "omni_reference_task_type needs references",
        "omni_reference_task_type",
      );
    if (t === "edit" || t === "extend") {
      if (!d.reference_video_urls)
        fail(`${t} needs reference_video_urls`, "reference_video_urls");
      if (d.aspect_ratio && d.aspect_ratio !== "adaptive")
        fail(`${t} needs aspect_ratio adaptive`, "aspect_ratio");
    }
    if (t === "edit" && d.duration !== undefined && d.duration !== -1)
      fail("edit needs duration -1", "duration");
  });
export type Seedance26VideoRequest = z.infer<typeof Seedance26VideoSchema>;

// ---------------------------------------------------------------------------
// Kling 4.5 Preview
// ---------------------------------------------------------------------------

export type Kling45Mode = "text-to-video" | "image-to-video" | "draft-to-video";

export function resolveKling45Mode(args: {
  draft_task_id?: unknown;
  first_frame_url?: unknown;
}): Kling45Mode {
  if (args.draft_task_id) return "draft-to-video";
  return args.first_frame_url ? "image-to-video" : "text-to-video";
}

export const Kling45VideoSchema = z
  .object({
    prompt: z
      .string()
      .min(1)
      .max(52000)
      .optional()
      .describe(
        "Required for text-to-video, optional with first_frame_url. Max 52000 characters (English) or 22000 (other scripts)",
      ),
    first_frame_url: httpUrl
      .optional()
      .describe("Start frame (JPG/PNG, max 30MB) -> image-to-video"),
    last_frame_url: httpUrl
      .optional()
      .describe("End frame, needs first_frame_url"),
    duration: z
      .number()
      .int()
      .min(3)
      .max(45)
      .optional()
      .describe(
        "3-45 seconds. Set it to control cost: when omitted, the length stated in the prompt is used, else 30 seconds are generated and billed",
      ),
    resolution: z
      .enum(["480p", "1080p"])
      .optional()
      .describe("Default 1080p (480p with draft)"),
    aspect_ratio: z
      .enum(["auto", "21:9", "16:9", "4:3", "1:1", "3:4", "9:16"])
      .optional()
      .describe("Text-to-video only (default auto)"),
    draft: z
      .boolean()
      .optional()
      .describe(
        "Make a 480p draft that can be turned into a 1080p video within 14 days via draft_task_id",
      ),
    draft_task_id: z
      .string()
      .min(1)
      .max(100)
      .optional()
      .describe(
        "Finalize mode: task_id of a succeeded draft -> same video in 1080p (billed again). Takes no other input",
      ),
    callBackUrl,
  })
  .superRefine((d, ctx) => {
    const fail = (message: string, path: string) =>
      ctx.addIssue({ code: "custom", message, path: [path] });
    if (d.draft_task_id) {
      rejectKeys(
        d,
        [
          "prompt",
          "first_frame_url",
          "last_frame_url",
          "duration",
          "resolution",
          "aspect_ratio",
          "draft",
        ],
        "Draft finalize",
        fail,
      );
      return;
    }
    if (d.last_frame_url && !d.first_frame_url)
      fail("last_frame_url needs first_frame_url", "last_frame_url");
    if (!d.prompt && !d.first_frame_url)
      fail("prompt is required for text-to-video", "prompt");
    if (d.first_frame_url && d.aspect_ratio)
      fail("aspect_ratio is text-to-video only", "aspect_ratio");
    if (d.draft && d.resolution === "1080p")
      fail("A draft is always 480p", "resolution");
  });
export type Kling45VideoRequest = z.infer<typeof Kling45VideoSchema>;

// ---------------------------------------------------------------------------
// MAGI-2
// ---------------------------------------------------------------------------

export type MagiMode =
  | "text-to-video"
  | "image-to-video"
  | "reference-to-video";

export function resolveMagiMode(args: {
  first_frame_url?: unknown;
  reference_image_urls?: unknown;
  reference_video_urls?: unknown;
  reference_audio_urls?: unknown;
}): MagiMode {
  if (args.first_frame_url) return "image-to-video";
  return args.reference_image_urls ||
    args.reference_video_urls ||
    args.reference_audio_urls
    ? "reference-to-video"
    : "text-to-video";
}

export const MagiVideoSchema = z
  .object({
    prompt: z
      .string()
      .min(1)
      .max(15000)
      .describe("Subjects, action, camera and sound; put dialogue in quotes"),
    first_frame_url: httpUrl
      .optional()
      .describe("Start frame -> image-to-video (output keeps its ratio)"),
    last_frame_url: httpUrl
      .optional()
      .describe("End frame, needs first_frame_url"),
    reference_image_urls: z.array(httpUrl).min(1).max(10).optional(),
    reference_video_urls: z
      .array(httpUrl)
      .min(1)
      .max(5)
      .optional()
      .describe("MP4/MOV, 2-30s each, total <=30s"),
    reference_audio_urls: z
      .array(httpUrl)
      .min(1)
      .max(5)
      .optional()
      .describe("MP3/WAV, 2-30s each, total <=30s"),
    duration: z
      .number()
      .int()
      .min(4)
      .max(30)
      .default(5)
      .optional()
      .describe("4-30 seconds (default 5)"),
    aspect_ratio: z
      .enum(["21:9", "16:9", "4:3", "1:1", "3:4", "9:16"])
      .optional()
      .describe("Default 16:9; not with first_frame_url"),
    generate_audio: z.boolean().optional().describe("Default true"),
    seed: z.number().int().min(0).max(2147483647).optional(),
    callBackUrl,
  })
  .superRefine((d, ctx) => {
    const fail = (message: string, path: string) =>
      ctx.addIssue({ code: "custom", message, path: [path] });
    if (d.last_frame_url && !d.first_frame_url)
      fail("last_frame_url needs first_frame_url", "last_frame_url");
    if (d.first_frame_url)
      rejectKeys(
        d,
        [
          "reference_image_urls",
          "reference_video_urls",
          "reference_audio_urls",
          "aspect_ratio",
        ],
        "Image-to-video",
        fail,
      );
  });
export type MagiVideoRequest = z.infer<typeof MagiVideoSchema>;

// ---------------------------------------------------------------------------
// Ideogram 4.6 Dev
// ---------------------------------------------------------------------------

const ideogramSide = z
  .number()
  .int()
  .min(256)
  .max(4096)
  .multipleOf(32)
  .optional();

export const IdeogramImageSchema = z
  .object({
    prompt: z
      .string()
      .min(1)
      .max(5000)
      .describe("Image description, or the editing instruction with image_url"),
    image_url: httpUrl
      .optional()
      .describe("Image to edit (JPG/PNG/WEBP, max 30MB) -> edit mode"),
    reference_image_urls: z
      .array(httpUrl)
      .min(1)
      .max(4)
      .optional()
      .describe("Edit mode: up to 4 images to combine into the result"),
    image_size: z
      .enum([
        "auto",
        "square_hd",
        "square",
        "portrait_4_3",
        "portrait_16_9",
        "landscape_4_3",
        "landscape_16_9",
      ])
      .optional()
      .describe(
        "Preset (default auto: 2048x2048, or the source size when editing). Only auto keeps untouched areas of an edited image unchanged",
      ),
    width: ideogramSide.describe(
      "Custom width 256-4096, multiple of 32, with height (instead of image_size)",
    ),
    height: ideogramSide.describe("Custom height, see width; max ratio 6:1"),
    enable_prompt_expansion: z
      .boolean()
      .optional()
      .describe("Text-to-image only (default true); false is much faster"),
    seed: z.number().int().min(0).max(2147483647).optional(),
    callBackUrl,
  })
  .superRefine((d, ctx) => {
    const fail = (message: string, path: string) =>
      ctx.addIssue({ code: "custom", message, path: [path] });
    if (d.reference_image_urls && !d.image_url)
      fail("reference_image_urls needs image_url", "reference_image_urls");
    if (d.image_url && d.enable_prompt_expansion !== undefined)
      fail(
        "enable_prompt_expansion is text-to-image only",
        "enable_prompt_expansion",
      );
    if ((d.width === undefined) !== (d.height === undefined))
      fail("width and height must be set together", "width");
    if (d.width && d.height) {
      if (d.image_size)
        fail("Use either image_size or width/height", "image_size");
      if (Math.max(d.width, d.height) > 6 * Math.min(d.width, d.height))
        fail("The long side may be at most 6 times the short side", "width");
    }
  });
export type IdeogramImageRequest = z.infer<typeof IdeogramImageSchema>;

// ---------------------------------------------------------------------------
// Seed3D 3.0 (ByteDance)
// ---------------------------------------------------------------------------

export const SEED3D_FACE_RANGES = {
  low: [10_000, 500_000],
  medium: [30_000, 1_000_000],
  high: [30_000, 2_000_000],
  xhigh: [1_500_000, 2_500_000],
  ultra: [2_000_000, 3_500_000],
} as const;

const seed3dUrl = httpUrl.max(2048);

export const Seed3dModelSchema = z
  .object({
    front_image_url: seed3dUrl.describe(
      "Required: photo of the object from the front, plain background works best",
    ),
    back_image_url: seed3dUrl.optional().describe("Same object from the back"),
    left_image_url: seed3dUrl.optional().describe("Same object from the left"),
    right_image_url: seed3dUrl
      .optional()
      .describe("Same object from the right"),
    top_image_url: seed3dUrl.optional().describe("Same object from the top"),
    bottom_image_url: seed3dUrl
      .optional()
      .describe("Same object from the bottom"),
    mesh_url: seed3dUrl
      .optional()
      .describe(
        "Texture mode: direct link to an untextured GLB (no ZIP) that gets PBR textures from the photos",
      ),
    geometry_quality: z
      .enum(["low", "medium", "high", "xhigh", "ultra"])
      .optional()
      .describe(
        "Image-to-3D: mesh detail (default medium). Higher is slower and costs more",
      ),
    face_count: z
      .number()
      .int()
      .optional()
      .describe(
        "Image-to-3D: target faces. low 10k-500k, medium 30k-1M, high 30k-2M, xhigh 1.5M-2.5M, ultra 2M-3.5M",
      ),
    geometry_detail: z
      .enum(["micro", "smooth"])
      .optional()
      .describe("Image-to-3D: only with geometry_quality high, xhigh or ultra"),
    texture: z
      .boolean()
      .optional()
      .describe("Image-to-3D: false = untextured white model (default true)"),
    texture_resolution: z
      .enum(["4k", "8k"])
      .optional()
      .describe("Default 4k; ignored with texture false"),
    preserve_uv: z
      .boolean()
      .optional()
      .describe("Texture mode: keep the UV coordinates of mesh_url"),
    file_format: z
      .enum(["glb", "obj", "usd", "usdz", "fbx", "3mf", "stl"])
      .optional()
      .describe(
        "File inside the result ZIP (default glb; stl needs texture false)",
      ),
    callBackUrl,
  })
  .superRefine((d, ctx) => {
    const fail = (message: string, path: string) =>
      ctx.addIssue({ code: "custom", message, path: [path] });
    if (d.mesh_url) {
      rejectKeys(
        d,
        ["geometry_quality", "face_count", "geometry_detail", "texture"],
        "Texture mode (mesh_url)",
        fail,
      );
      if (d.file_format === "stl")
        fail("stl cannot hold textures", "file_format");
      return;
    }
    if (d.preserve_uv !== undefined)
      fail("preserve_uv needs mesh_url", "preserve_uv");
    if (d.file_format === "stl" && d.texture !== false)
      fail("stl needs texture false", "file_format");
    const quality = d.geometry_quality ?? "medium";
    if (d.geometry_detail && (quality === "low" || quality === "medium"))
      fail(
        "geometry_detail needs geometry_quality high, xhigh or ultra",
        "geometry_detail",
      );
    const [min, max] = SEED3D_FACE_RANGES[quality];
    if (
      d.face_count !== undefined &&
      (d.face_count < min || d.face_count > max)
    )
      fail(`face_count for ${quality} is ${min}-${max}`, "face_count");
  });
export type Seed3dModelRequest = z.infer<typeof Seed3dModelSchema>;

// ---------------------------------------------------------------------------
// Kie.ai's own utilities: image/video upscale, NSFW moderation
// ---------------------------------------------------------------------------

export const KieUpscaleImageSchema = z.object({
  image_url: httpUrl.describe(
    "Image to upscale (JPG, PNG, WEBP, first GIF frame; max 20MB)",
  ),
  upscale_factor: z
    .enum(["1", "2", "4", "8"])
    .default("2")
    .optional()
    .describe(
      "Factor per side (default 2; 1 = enhance only). Output max 67 megapixels",
    ),
  callBackUrl,
});
export type KieUpscaleImageRequest = z.infer<typeof KieUpscaleImageSchema>;

export const KieUpscaleVideoSchema = z.object({
  video_url: httpUrl.describe(
    "Video to upscale (MP4, MOV, MKV; max 50MB and 60 seconds)",
  ),
  resolution: z
    .enum(["1080P", "2K", "4K"])
    .default("2K")
    .optional()
    .describe("Output box, ratio is kept (default 2K)"),
  callBackUrl,
});
export type KieUpscaleVideoRequest = z.infer<typeof KieUpscaleVideoSchema>;

export const NsfwModerationSchema = z
  .object({
    text: z
      .string()
      .min(1)
      .max(12000)
      .optional()
      .describe("Text to check, any language"),
    image_url: httpUrl
      .optional()
      .describe("One image to check (JPG, PNG, WEBP, first GIF frame; 20MB)"),
    scene: z
      .enum(["adult", "social", "strict"])
      .default("social")
      .optional()
      .describe(
        "adult allows adult content, social (default) blocks nudity, strict also blocks suggestive content",
      ),
    callBackUrl,
  })
  .refine((d) => d.text || d.image_url, {
    message: "Provide text, image_url or both",
    path: ["text"],
  });
export type NsfwModerationRequest = z.infer<typeof NsfwModerationSchema>;
