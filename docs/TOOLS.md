# Kie.ai Tool Reference

> Generated from the tool registry. Do not edit by hand, run `npm run docs` to regenerate.

Every tool below is available in both the MCP server and the `kie-cli` CLI. Parameters are derived from each tool's schema, so this list always matches the code.

## Contents

- **Image:** [bytedance_seedream_image](#bytedance_seedream_image), [flux_kontext_image](#flux_kontext_image), [flux2_image](#flux2_image), [flux3_klein_image](#flux3_klein_image), [gpt_image](#gpt_image), [gpt_image_2](#gpt_image_2), [gpt_image_2_6](#gpt_image_2_6), [ideogram_image](#ideogram_image), [ideogram_reframe](#ideogram_reframe), [kie_upscale_image](#kie_upscale_image), [kling_image](#kling_image), [midjourney_generate](#midjourney_generate), [minimax_h3_image](#minimax_h3_image), [nano_banana_3_image](#nano_banana_3_image), [nano_banana_image](#nano_banana_image), [nsfw_moderation](#nsfw_moderation), [qwen_image](#qwen_image), [recraft_remove_background](#recraft_remove_background), [seed3d_model](#seed3d_model), [seedream_5_5_image](#seedream_5_5_image), [topaz_upscale_image](#topaz_upscale_image), [wan_image](#wan_image), [z_image](#z_image)
- **Video:** [bytedance_seedance_video](#bytedance_seedance_video), [gemini_omni](#gemini_omni), [gemini_omni_flash_video](#gemini_omni_flash_video), [grok_imagine](#grok_imagine), [grok_imagine_video](#grok_imagine_video), [hailuo_video](#hailuo_video), [happyhorse_video](#happyhorse_video), [happywan_video](#happywan_video), [infinitalk_lip_sync](#infinitalk_lip_sync), [kie_upscale_video](#kie_upscale_video), [kling_4_5_video](#kling_4_5_video), [kling_4_video](#kling_4_video), [kling_avatar](#kling_avatar), [kling_omni_video](#kling_omni_video), [kling_video](#kling_video), [longcat_avatar](#longcat_avatar), [ltx_video](#ltx_video), [magi_video](#magi_video), [muse_video](#muse_video), [omnihuman_2_video](#omnihuman_2_video), [omnihuman_video](#omnihuman_video), [pixverse_video](#pixverse_video), [runway_aleph_video](#runway_aleph_video), [seedance_2_6_video](#seedance_2_6_video), [seedance_flash_video](#seedance_flash_video), [topaz_upscale_video](#topaz_upscale_video), [veo3_generate_video](#veo3_generate_video), [veo3_get_1080p_video](#veo3_get_1080p_video), [vidu_video](#vidu_video), [wan_animate](#wan_animate), [wan_video](#wan_video)
- **Audio:** [elevenlabs_dialogue](#elevenlabs_dialogue), [elevenlabs_tts](#elevenlabs_tts), [elevenlabs_tts_v4](#elevenlabs_tts_v4), [elevenlabs_ttsfx](#elevenlabs_ttsfx), [gemini_tts](#gemini_tts), [nemotron_transcribe](#nemotron_transcribe), [seed_audio](#seed_audio), [suno_generate_music](#suno_generate_music)
- **Utility:** [finalize_upload](#finalize_upload), [get_task_status](#get_task_status), [get_upload_url](#get_upload_url), [list_models](#list_models), [list_tasks](#list_tasks), [prepare_media_generation](#prepare_media_generation), [submit_media_generation](#submit_media_generation), [upload_file](#upload_file), [upload_widget](#upload_widget), [wait_for_task](#wait_for_task)

---

## Image tools

### bytedance_seedream_image

Generate, edit, or decompose images into layers using Seedream 5 Pro or Flash. image_urls selects editing; image_url selects layer decomposition. Older versions are removed.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `version` | `5-pro` / `5-flash` | no | Seedream 5 Pro or Flash; older versions are removed (default: `"5-pro"`) |
| `operation` | `generate` / `layer-decomposition` | no | Defaults to layer-decomposition with image_url, otherwise generate/edit |
| `prompt` | string | no | 3-5000 characters for generation/editing; optional for layer decomposition |
| `image_urls` | array | no | Up to 10 reference images for editing |
| `image_url` | string | no | Single source image for layer decomposition; cannot be combined with image_urls |
| `aspect_ratio` | `1:1` / `4:3` / `3:4` / `16:9` / `9:16` / `2:3` / `3:2` / `21:9` | no | Generation/edit aspect ratio, default 1:1 |
| `quality` | `basic` / `high` | no | Pro generation/edit only: basic = 1K, high = 2K |
| `size` | `auto` / `1K` / `1.5K` / `2K` | no | Flash generation/edit size, default 1K; layer decomposition size, default auto |
| `output_format` | `png` / `jpeg` | no | Generation default png; layer base image default jpeg, separated layers are PNG |
| `nsfw_checker` | boolean | no | Generation/edit content filtering; unavailable for layer decomposition |
| `callBackUrl` | string | no | Optional callback URL, with KIE_AI_CALLBACK_URL fallback |

### flux_kontext_image

Generate or edit images using Flux Kontext AI models (unified tool for text-to-image generation and image editing)

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | yes | Text prompt describing the desired image or edit (max 5000 characters, English recommended) |
| `enableTranslation` | boolean | no | Automatically translate non-English prompts to English (default: `true`) |
| `uploadCn` | boolean | no | Route uploads via China servers for better performance in Asia (default: `false`) |
| `inputImage` | string | no | Input image URL for editing mode (required for image editing, omit for text-to-image generation) |
| `aspectRatio` | `21:9` / `16:9` / `4:3` / `1:1` / `3:4` / `9:16` | no | Output image aspect ratio (default: 16:9) (default: `"16:9"`) |
| `outputFormat` | `jpeg` / `png` | no | Output image format (default: `"jpeg"`) |
| `promptUpsampling` | boolean | no | Enable prompt enhancement for better results (may increase processing time) (default: `false`) |
| `model` | `flux-kontext-pro` / `flux-kontext-max` | no | Model version to use for generation (default: `"flux-kontext-pro"`) |
| `callBackUrl` | string | no | Optional: URL for task completion notifications (uses KIE_AI_CALLBACK_URL env var if not provided) |
| `safetyTolerance` | integer | no | Content moderation level (0-6 for generation, 0-2 for editing) (default: `6`) |
| `watermark` | string | no | Watermark identifier to add to the generated image |

### flux2_image

Generate and edit images using Black Forest Labs' Flux 2 models (Pro/Flex) with multi-reference consistency, photoreal detail, and accurate text rendering

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | yes | Text prompt describing the desired image (3-5000 characters) |
| `input_urls` | array | no | Reference images for image-to-image mode (1-8 URLs). Omit for text-to-image mode. |
| `aspect_ratio` | `1:1` / `4:3` / `3:4` / `16:9` / `9:16` / `3:2` / `2:3` / `auto` | no | Aspect ratio for the generated image. 'auto' only valid with input_urls. (default: `"1:1"`) |
| `resolution` | `1K` / `2K` | no | Output resolution. (default: `"1K"`) |
| `model_type` | `pro` / `flex` | no | Model variant: 'pro' for fast reliable results, 'flex' for more control and fine-tuning. (default: `"pro"`) |
| `callBackUrl` | string | no | Optional: URL for task completion notifications (uses KIE_AI_CALLBACK_URL env var if not provided) |

### flux3_klein_image

Generate or edit images with FLUX 3 Klein (fast and cheap: 1.6 credits at 1K). Text-to-image, or edit with up to 10 input images. 1K-4K or custom size, 1-4 images.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | yes | Prompt or edit instruction (max 5000 chars) |
| `image_urls` | array | no | 1-10 input images -> edit mode (JPG/PNG/WebP, max 30MB) |
| `aspect_ratio` | `1:1` / `4:3` / `3:4` / `3:2` / `2:3` / `16:9` / `9:16` / `21:9` / `9:21` / `auto` | no | Default 1:1 (generate) / auto = first input image (edit) |
| `resolution` | `1K` / `2K` / `4K` | no | 1K (1.6 credits), 2K (2.5), 4K (6.5) per image (default: `"1K"`) |
| `width` | integer | no | Custom width; needs height |
| `height` | integer | no | Custom height; needs width |
| `output_format` | `png` / `jpeg` / `webp` | no |  (default: `"png"`) |
| `num_images` | integer | no | 1-4 images (default: `1`) |
| `seed` | integer | no |  |
| `enhance_prompt` | boolean | no | Let FLUX rewrite the prompt (default true) |
| `nsfw_checker` | boolean | no | Extra NSFW filtering (default false) |
| `callBackUrl` | string | no |  |

### gpt_image

Generate and edit images using GPT Image 2.5 Flare or Sunburst with up to 16 references, 1K/2K/4K output, and background control. The old `gpt_image_2` name is retired.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `model` | `flare` / `sunburst` | no | GPT Image 2.5 variant; GPT Image 2 routing is removed (default: `"flare"`) |
| `prompt` | string | yes | Text prompt describing the desired image (max 20000 characters) |
| `input_urls` | array | no | Array of up to 16 image URLs for image-to-image mode. Omit for text-to-image. |
| `aspect_ratio` | `auto` / `1:1` / `3:2` / `2:3` / `4:3` / `3:4` / `16:9` / `9:16` / `21:9` / `27:16` / `16:27` / `9:8` / `8:9` | no | Image aspect ratio (default: `"auto"`) |
| `resolution` | `1K` / `2K` / `4K` | no | Output resolution (default: `"1K"`) |
| `background` | `transparent` / `opaque` / `auto` | no | Image background |
| `callBackUrl` | string | no | Optional: URL for task completion notifications (uses KIE_AI_CALLBACK_URL env var if not provided) |

### gpt_image_2

Alias of `gpt_image` (old name, kept for existing workflows). Generate and edit images using GPT Image 2.5 Flare or Sunburst with up to 16 references, 1K/2K/4K output, and background control. Prefer `gpt_image` for new work.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `model` | `flare` / `sunburst` | no | GPT Image 2.5 variant; GPT Image 2 routing is removed (default: `"flare"`) |
| `prompt` | string | yes | Text prompt describing the desired image (max 20000 characters) |
| `input_urls` | array | no | Array of up to 16 image URLs for image-to-image mode. Omit for text-to-image. |
| `aspect_ratio` | `auto` / `1:1` / `3:2` / `2:3` / `4:3` / `3:4` / `16:9` / `9:16` / `21:9` / `27:16` / `16:27` / `9:8` / `8:9` | no | Image aspect ratio (default: `"auto"`) |
| `resolution` | `1K` / `2K` / `4K` | no | Output resolution (default: `"1K"`) |
| `background` | `transparent` / `opaque` / `auto` | no | Image background |
| `callBackUrl` | string | no | Optional: URL for task completion notifications (uses KIE_AI_CALLBACK_URL env var if not provided) |

### gpt_image_2_6

GPT Image 2.6 Flare (default), Sunburst or Economy: text-to-image or editing with up to 16 images (input_urls), masks and markup, 1K/2K/4K, transparent background, and output as png, jpeg, webp, animated gif or svg.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `variant` | `flare` / `sunburst` / `economy` | no | flare (default), sunburst, or economy (cheap, 1K only, png/gif) (default: `"flare"`) |
| `prompt` | string | yes | Prompt (max 32000; economy 20000). Put text to render in quotes |
| `input_urls` | array | no | 1-16 reference images -> image-to-image (JPEG/PNG/WebP) |
| `mask_url` | string | no | Flare/Sunburst edit: inpaint mask (not with markup, gif or svg) |
| `markup` | string | no | Flare/Sunburst edit: transparent PNG drawn over the first image |
| `aspect_ratio` | `auto` / `1:1` / `3:2` / `2:3` / `4:3` / `3:4` / `5:4` / `4:5` / `16:9` / `9:16` / `2:1` / `1:2` / `21:9` / `9:21` / `3:1` / `1:3` | no | Default auto |
| `resolution` | `1K` / `2K` / `4K` | no | Flare/Sunburst: 1K (default), 2K, 4K |
| `quality` | `low` / `medium` / `high` / `xhigh` / `max` / `auto` | no | Flare/Sunburst: default medium |
| `background` | `transparent` / `opaque` / `auto` | no | transparent needs png, webp or gif |
| `output_format` | `png` / `jpeg` / `webp` / `gif` / `svg` | no | png (default), jpeg, webp, gif (animated sprite), svg. Economy: png or gif (text-to-image) |
| `complexity` | `low` / `medium` / `high` | no |  |
| `moderation` | `auto` / `low` | no |  |
| `output_compression` | integer | no | jpeg/webp only |
| `size` | string | no | GIF text-to-image only: per-frame WxH (multiples of 16) or auto (512x512) |
| `frame_count` | integer | no | GIF only: Flare/Sunburst 2-16 (default 9); economy 4, 9, 16, 25, 36 or 64 |
| `frame_duration_ms` | integer | no | GIF only: 20-2000 ms per frame (default 200) |
| `svg_model` | `gpt-6-sol` / `gpt-5.6-luna` / `gpt-5.6-terra` | no | SVG only: text model that writes the SVG (default gpt-5.6-luna) |
| `callBackUrl` | string | no |  |

### ideogram_image

Ideogram 4.6 Dev: text-to-image with strong lettering, or editing of image_url by instruction with up to 4 reference images. Presets or exact sizes up to 4096x4096.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | yes | Image description, or the editing instruction with image_url |
| `image_url` | string | no | Image to edit (JPG/PNG/WEBP, max 30MB) -> edit mode |
| `reference_image_urls` | array | no | Edit mode: up to 4 images to combine into the result |
| `image_size` | `auto` / `square_hd` / `square` / `portrait_4_3` / `portrait_16_9` / `landscape_4_3` / `landscape_16_9` | no | Preset (default auto: 2048x2048, or the source size when editing). Only auto keeps untouched areas of an edited image unchanged |
| `width` | integer | no | Custom width 256-4096, multiple of 32, with height (instead of image_size) |
| `height` | integer | no | Custom height, see width; max ratio 6:1 |
| `enable_prompt_expansion` | boolean | no | Text-to-image only (default true); false is much faster |
| `seed` | integer | no |  |
| `callBackUrl` | string | no |  |

### ideogram_reframe

Reframe images to different aspect ratios and sizes using Ideogram V3 Reframe model

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `image_url` | string | yes | URL of image to reframe (JPEG, PNG, WEBP, max 10MB) |
| `image_size` | `square` / `square_hd` / `portrait_4_3` / `portrait_16_9` / `landscape_4_3` / `landscape_16_9` | no | Output size for the reframed image (default: `"square_hd"`) |
| `rendering_speed` | `TURBO` / `BALANCED` / `QUALITY` | no | Rendering speed for generation (default: `"BALANCED"`) |
| `style` | `AUTO` / `GENERAL` / `REALISTIC` / `DESIGN` | no | Style type for generation (default: `"AUTO"`) |
| `num_images` | `1` / `2` / `3` / `4` | no | Number of images to generate (default: `"1"`) |
| `seed` | integer | no | Seed for reproducible results (default: `0`) |
| `callBackUrl` | string | no | Optional: URL for task completion notifications (uses KIE_AI_CALLBACK_URL env var if not provided) |

### kie_upscale_image

Kie Image Upscaler: enlarge an image 2x, 4x or 8x, or enhance it at the same size (1x). Text in the image is preserved. Output up to 67 megapixels.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `image_url` | string | yes | Image to upscale (JPG, PNG, WEBP, first GIF frame; max 20MB) |
| `upscale_factor` | `1` / `2` / `4` / `8` | no | Factor per side (default 2; 1 = enhance only). Output max 67 megapixels (default: `"2"`) |
| `callBackUrl` | string | no |  |

### kling_image

Kling Image 4.0 (Nov 2026): text-to-image or reference images (@image_1) and subjects (@name), 2k/4k/8k, series of up to 10 coherent images. Set skill to make ONE long image instead: ecommerce product detail page (1-3 product images) or webpage design.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | yes | Prompt. Refer to images as @image_1, @image_2 and elements as @name; put rendered text in quotes. Long image webpage: @style / @subject |
| `image_urls` | array | no | Reference images (jpg/png, max 20MB). Long image ecommerce: 1-3 product images |
| `elements` | array | no | Subjects (2-4 views each) referenced as @name; images + elements <= 10 |
| `mode` | `default` / `series` | no | default (1-9 images) or series (coherent set of 2-10 images) |
| `count` | integer | no | Number of images (default 1; series 2-10) |
| `aspect_ratio` | `auto` / `9:16` / `2:3` / `3:4` / `1:1` / `4:3` / `3:2` / `16:9` / `21:9` | no | Aspect ratio (default auto) |
| `resolution` | `1k` / `2k` / `4k` / `8k` | no | Image: 2k (default), 4k, 8k. Long image: 1k or 2k (default) |
| `skill` | `ecommerce` / `webpage` | no | Set to make ONE long image: ecommerce = product detail page (needs image_urls), webpage = web page design |
| `length` | `short` / `medium` / `long` | no | Long image ecommerce: number of sections (default medium) |
| `style_image` | string | no | Long image webpage: style reference (@style) |
| `subject_image` | string | no | Long image webpage: subject reference (@subject) |
| `callBackUrl` | string | no |  |

### midjourney_generate

Generate images and videos using Midjourney AI models (unified tool for text-to-image, image-to-image, style reference, omni reference, and video generation)

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | yes | Text prompt describing the desired image or video (max 2000 characters) |
| `fileUrl` | string | no | Single image URL for image-to-image or video generation (legacy - use fileUrls instead) |
| `fileUrls` | array | no | Array of image URLs for image-to-image or video generation (recommended) |
| `taskType` | `mj_txt2img` / `mj_img2img` / `mj_style_reference` / `mj_omni_reference` / `mj_video` / `mj_video_hd` | no | Task type for generation mode (auto-detected if not provided) |
| `aspectRatio` | `1:1` / `9:16` / `16:9` / `4:3` / `3:4` / `21:9` / `2:3` / `3:2` | no | Output aspect ratio (default: `"1:1"`) |
| `processMode` | `relax` / `fast` | no |  (default: `"relax"`) |
| `weird` | integer | no |  |
| `raw` | boolean | no |  (default: `false`) |
| `seed` | integer | no |  |
| `stylize` | integer | no |  |
| `quality` | number | no |  |
| `chaos` | integer | no |  |
| `repeat` | integer | no |  |
| `stop` | integer | no |  |
| `motion` | number | no | Motion level for video generation (required for video mode) |
| `videoBatchSize` | integer | no | Number of videos to generate (video mode only) |
| `high_definition_video` | boolean | no | Use high definition video generation instead of standard definition (default: `false`) |
| `ow` | string | no | Omni intensity parameter for omni reference tasks (1-1000) |
| `sref` | string | no |  |
| `version` | string | no | Midjourney model version |
| `speed` | `relax` / `fast` / `turbo` | no | Generation speed (not required for video/omni tasks) |
| `variety` | integer | no | Controls diversity of generated results (0-100, increment by 5) |
| `stylization` | integer | no | Artistic style intensity (0-1000, suggested multiple of 50) |
| `weirdness` | integer | no | Creativity and uniqueness level (0-3000, suggested multiple of 100) |
| `enableTranslation` | boolean | no | Auto-translate non-English prompts to English |
| `waterMark` | string | no | Watermark identifier |
| `callBackUrl` | string | no | Optional: URL for task completion notifications (uses KIE_AI_CALLBACK_URL env var if not provided) |

### minimax_h3_image

MiniMax H3 Image: text-to-image or editing with up to 16 images (image_urls, refer to them as <Picture 1>), 1K/2K/4K presets or exact width/height, optional prompt expansion.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | yes | Prompt (zh/en). Editing: refer to images as <Picture 1>, <Picture 2> |
| `image_urls` | array | no | 1-16 images -> image editing (JPG/PNG/WEBP/HEIC/BMP, <=20MB) |
| `aspect_ratio` | `auto` / `1:1` / `5:4` / `4:3` / `3:2` / `16:9` / `21:9` / `4:5` / `3:4` / `2:3` / `9:16` | no | Default auto (not with width/height) |
| `resolution` | `1K` / `2K` / `4K` | no | 1K, 2K (default), 4K (not with width/height) |
| `width` | integer | no | Custom size; set with height |
| `height` | integer | no | Custom size; set with width |
| `seed` | integer | no |  |
| `expand_prompt` | boolean | no | Rewrite the prompt into detailed English (default true) |
| `output_format` | `png` / `jpeg` | no |  |
| `callBackUrl` | string | no |  |

### nano_banana_3_image

Google Nano Banana 3 (Dec 2026): generate or edit images up to 8K (up to 14 references, masks, transparent background, video as context), plus upscale (2K-8K), segment (cut out objects as transparent PNGs) and layers (split an image into transparent layers). Mode is auto-detected or set with mode.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `mode` | `generate` / `upscale` / `segment` / `layers` | no | generate (default; text-to-image or edit with image_input), upscale, segment (cut out objects) or layers (split into transparent layers). Auto: objects/marked_image_url -> segment, num_layers/layer_prompts -> layers |
| `prompt` | string | no | generate: required. layers: optional (max 2000) which elements to separate. segment: optional extra cutout instructions (max 500) |
| `image_input` | array | no | generate: up to 14 reference/edit images (10 objects + 4 characters). Refer to them as 'Image 2' etc. |
| `image_url` | string | no | upscale/segment/layers: the single source image (PNG/JPEG) |
| `aspect_ratio` | `auto` / `1:1` / `2:3` / `3:2` / `1:4` / `4:1` / `3:4` / `4:3` / `4:5` / `5:4` / `1:8` / `8:1` / `9:16` / `16:9` / `21:9` | no | generate/layers: aspect ratio (default auto) |
| `resolution` | `1K` / `2K` / `4K` / `8K` | no | Output tier: 1K (default), 2K, 4K, 8K. Upscale: 2K (default), 4K, 8K |
| `background` | `auto` / `transparent` / `opaque` | no | generate: transparent = subject on alpha background (PNG/WebP) |
| `video_url` | string | no | generate: YouTube or MP4/MOV/WebM video as extra context (max 10 min) |
| `mask_url` | string | no | generate: PNG mask for the first image_input (white = edit, black = keep) |
| `output_format` | `auto` / `png` / `jpeg` / `jpg` / `webp` | no | generate/upscale: output format (default auto) |
| `num_layers` | any | no | layers: 3-6 layers incl. background, or auto (default) |
| `layer_prompts` | array | no | layers: 3-6 descriptions, first = background |
| `objects` | array | no | segment: 1-6 objects to cut out, one transparent PNG each |
| `marked_image_url` | string | no | segment: copy of image_url with the target marked by a red box/circle |
| `placement` | `original` / `centered` | no | segment: original position (default) or centered tight crop |
| `callBackUrl` | string | no |  |

### nano_banana_image

Generate and edit images using Nano Banana 2, the faster 1K Nano Banana 2 Lite, Nano Banana Pro or Nano Banana 2.1. Nano Banana 2 supports 4K, 14 references, and Google Search grounding; Lite supports up to 10 references; Pro up to 8 and 2.1 up to 10 references at up to 4K.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `model` | `nano-banana-2` / `nano-banana-2-lite` / `nano-banana-pro` / `nano-banana-2-1` | no | Nano Banana model: nano-banana-2 supports up to 4K and 14 references; nano-banana-2-lite is the faster 1K model with up to 10 references; nano-banana-pro (up to 4K, 8 references, no 1:4/4:1/1:8/8:1); nano-banana-2-1 (up to 4K, 10 references) (default: `"nano-banana-2"`) |
| `prompt` | string | no | Text prompt for image generation or editing (max 20000 chars). Nano Banana models support up to 20K characters. |
| `image_input` | array | no | Array of reference image URLs for editing mode (up to 14 images for multi-reference) |
| `output_format` | `png` / `jpg` | no | Output format for generate/edit modes (default: `"png"`) |
| `aspect_ratio` | `1:1` / `1:4` / `1:8` / `2:3` / `3:2` / `3:4` / `4:1` / `4:3` / `4:5` / `5:4` / `8:1` / `9:16` / `16:9` / `21:9` / `auto` | no | Aspect ratio for generate/edit modes (default: `"1:1"`) |
| `resolution` | `1K` / `2K` / `4K` | no | Output resolution: 1K (8 credits), 2K (12 credits), 4K (18 credits) (default: `"1K"`) |
| `google_search` | boolean | no | Enable Google Search grounding for factual image generation (default: `false`) |
| `callBackUrl` | string | no | Optional URL for task completion notifications (uses KIE_AI_CALLBACK_URL if not provided) |

### nsfw_moderation

Check a text, one image, or both for sexual content and get a pass or block verdict (scene: adult, social or strict). The verdict is in the task result (resultObject), there is no result file.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `text` | string | no | Text to check, any language |
| `image_url` | string | no | One image to check (JPG, PNG, WEBP, first GIF frame; 20MB) |
| `scene` | `adult` / `social` / `strict` | no | adult allows adult content, social (default) blocks nudity, strict also blocks suggestive content (default: `"social"`) |
| `callBackUrl` | string | no |  |

### qwen_image

Generate and edit images using Qwen3 or Qwen3 Pro. image_urls selects editing with up to 3 references. Supports 1K/2K, prompt rewriting, and PNG/JPEG. Older versions are removed.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `model` | `qwen3` / `qwen3-pro` | no | Qwen3 standard or Pro; older versions are removed (default: `"qwen3"`) |
| `prompt` | string | yes | Positive prompt, up to 5000 characters |
| `image_urls` | array | no | Up to 3 reference image URLs; omit for text-to-image |
| `resolution` | `1K` / `2K` | no | Output resolution (default: `"1K"`) |
| `image_size` | `1:1` / `3:2` / `2:3` / `4:3` / `3:4` / `16:9` / `9:16` / `21:9` | no | Output aspect ratio (default: `"16:9"`) |
| `output_format` | `png` / `jpeg` | no | Image format (default: `"png"`) |
| `prompt_extend` | boolean | no | Enable intelligent prompt rewriting (default: `true`) |
| `nsfw_checker` | boolean | no | Enable content filtering |
| `negative_prompt` | string | no | Negative prompt, up to 5000 characters |
| `seed` | integer | no | Random seed |
| `callBackUrl` | string | no | Optional callback URL, with KIE_AI_CALLBACK_URL fallback |

### recraft_remove_background

Remove backgrounds from images using Recraft AI background removal model

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `image` | string | yes | URL of image to remove background from (PNG, JPG, WEBP, max 5MB, 16MP, 4096px max, 256px min) |
| `callBackUrl` | string | no | Optional: URL for task completion notifications (uses KIE_AI_CALLBACK_URL env var if not provided) |

### seed3d_model

ByteDance Seed3D 3.0: turn photos of an object into a 3D model (glb, obj, usd, usdz, fbx, 3mf, stl; PBR textures or plain white), or paint textures onto an existing GLB (mesh_url). The result is a ZIP file.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `front_image_url` | string | yes | Required: photo of the object from the front, plain background works best |
| `back_image_url` | string | no | Same object from the back |
| `left_image_url` | string | no | Same object from the left |
| `right_image_url` | string | no | Same object from the right |
| `top_image_url` | string | no | Same object from the top |
| `bottom_image_url` | string | no | Same object from the bottom |
| `mesh_url` | string | no | Texture mode: direct link to an untextured GLB (no ZIP) that gets PBR textures from the photos |
| `geometry_quality` | `low` / `medium` / `high` / `xhigh` / `ultra` | no | Image-to-3D: mesh detail (default medium). Higher is slower and costs more |
| `face_count` | integer | no | Image-to-3D: target faces. low 10k-500k, medium 30k-1M, high 30k-2M, xhigh 1.5M-2.5M, ultra 2M-3.5M |
| `geometry_detail` | `micro` / `smooth` | no | Image-to-3D: only with geometry_quality high, xhigh or ultra |
| `texture` | boolean | no | Image-to-3D: false = untextured white model (default true) |
| `texture_resolution` | `4k` / `8k` | no | Default 4k; ignored with texture false |
| `preserve_uv` | boolean | no | Texture mode: keep the UV coordinates of mesh_url |
| `file_format` | `glb` / `obj` / `usd` / `usdz` / `fbx` / `3mf` / `stl` | no | File inside the result ZIP (default glb; stl needs texture false) |
| `callBackUrl` | string | no |  |

### seedream_5_5_image

ByteDance Seedream 5.5 (Nov 2026): text-to-image up to 3K with transparent background, image-to-image editing with up to 10 images (image_urls), or layer decomposition of one image into transparent PNG layers (image_url).

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | no | Prompt (5-5000 chars). Required for text-to-image and editing; optional for layers (max 2000, may use <bbox>x1 y1 x2 y2</bbox>) |
| `image_urls` | array | no | 1-10 images -> image-to-image editing (JPEG/PNG/WEBP, max 10MB) |
| `image_url` | string | no | One image -> layer decomposition into transparent PNG layers |
| `aspect_ratio` | `1:1` / `4:3` / `3:4` / `16:9` / `9:16` / `2:3` / `3:2` / `21:9` / `auto` | no | Aspect ratio. Text-to-image default 1:1; editing default auto |
| `size` | `1K` / `1.5K` / `2K` / `3K` / `auto` | no | 1K, 1.5K, 2K (default), 3K (not for layers); auto only for layers |
| `output_format` | `png` / `jpeg` | no | png (default) or jpeg; layers: format of the base image only |
| `background` | `auto` / `transparent` / `opaque` | no | Generation/editing: transparent needs png |
| `max_images` | integer | no | Layers: max outputs incl. base image (default 30) |
| `text_recognition` | boolean | no | Layers: recognize text in layers (default false) |
| `nsfw_checker` | boolean | no |  |
| `callBackUrl` | string | no |  |

### topaz_upscale_image

Upscale and enhance images using Topaz Labs AI upscaler. Increases resolution with high-fidelity detail restoration, natural texture reconstruction, and improved clarity. Supports 1x-8x upscaling (max output 20,000px per side). Pricing: 10 credits (≤2K), 20 credits (4K), 40 credits (8K).

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `image_url` | string | yes | URL of image to upscale (JPEG, PNG, WEBP, max 10MB) |
| `upscale_factor` | `1` / `2` / `4` / `8` | no | Upscale factor: 1x (enhance only), 2x (default), 4x, or 8x. Max output dimension is 20,000px. (default: `"2"`) |
| `callBackUrl` | string | no | Optional: URL for task completion notifications (uses KIE_AI_CALLBACK_URL env var if not provided) |

### wan_image

Generate and edit images using Wan 2.7 Image or Image Pro, with up to 9 references, sequential output, color palettes, and bounding-box editing.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `model` | `wan/2-7-image` / `wan/2-7-image-pro` | no | Wan 2.7 Image standard or Pro (default: `"wan/2-7-image"`) |
| `prompt` | string | yes | Image generation/editing prompt, up to 5000 characters |
| `input_urls` | array | no | Up to 9 input images; omit for text-to-image |
| `aspect_ratio` | `1:1` / `16:9` / `4:3` / `21:9` / `3:4` / `9:16` / `8:1` / `1:8` | no | Output ratio for text-to-image only |
| `enable_sequential` | boolean | no | Enable group/sequential image generation (default: `false`) |
| `n` | integer | no | 1-4 in standard mode, 1-12 in sequential mode; default 4 or 12 respectively |
| `resolution` | `1K` / `2K` / `4K` | no | Output resolution; Pro 4K is only available for non-sequential text-to-image (default: `"2K"`) |
| `thinking_mode` | boolean | no | Available only for non-sequential text-to-image |
| `color_palette` | array | no | 3-10 colors with xx.xx% ratios; non-sequential mode only |
| `bbox_list` | array | no | Editing boxes, one list per input image, up to two [x1,y1,x2,y2] boxes per image |
| `watermark` | boolean | no | Add a watermark |
| `seed` | integer | no | Random seed |
| `nsfw_checker` | boolean | no | Enable content filtering |
| `callBackUrl` | string | no | Optional callback URL, with KIE_AI_CALLBACK_URL fallback |

### z_image

Generate photorealistic images using Tongyi-MAI Z-Image model. Ultra-fast Turbo performance, accurate bilingual text rendering (Chinese/English), and strong semantic understanding.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | yes | Text prompt describing the desired image (max 5000 characters). Supports bilingual prompts. |
| `aspect_ratio` | `1:1` / `4:3` / `3:4` / `16:9` / `9:16` | no | Aspect ratio for the generated image (default: `"1:1"`) |
| `callBackUrl` | string | no | Optional: URL for task completion notifications (uses KIE_AI_CALLBACK_URL env var if not provided) |

## Video tools

### bytedance_seedance_video

Generate videos with ByteDance Seedance 2.5 using text, experimental semantic task continuation, first/last frames, or multimodal image/video/audio references.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | yes | Text prompt for video generation |
| `extension_task_id` | string | no | Experimental: previous Seedance task ID used as semantic continuation context; does not guarantee frame-to-frame continuity |
| `first_frame_url` | string | no | URL of the first-frame image for image-to-video |
| `last_frame_url` | string | no | URL of the last-frame image; requires first_frame_url |
| `reference_image_urls` | array | no | Reference image URLs for multimodal reference-to-video |
| `reference_video_urls` | array | no | Reference video URLs for multimodal reference-to-video |
| `reference_audio_urls` | array | no | Reference audio URLs for multimodal reference-to-video |
| `return_last_frame` | boolean | no | Return the generated last frame when requested |
| `generate_audio` | boolean | no | Generate audio for the video when requested |
| `resolution` | string | no | Output resolution (the official example uses 720p) |
| `aspect_ratio` | string | no | Aspect ratio of the generated video |
| `duration` | integer | no | Video duration in seconds (the official example uses 15) |
| `callBackUrl` | string | no | Optional: URL for task completion notifications (uses KIE_AI_CALLBACK_URL env var if not provided) |

### gemini_omni

Create Gemini Omni videos or reusable Omni characters and voices from multimodal inputs.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `operation` | `video` / `character` / `audio` | no |  (default: `"video"`) |
| `prompt` | string | no |  |
| `image_urls` | array | no |  |
| `audio_ids` | array | no |  |
| `video_list` | array | no |  |
| `character_ids` | array | no |  |
| `duration` | `4` / `6` / `8` / `10` | no |  |
| `aspect_ratio` | `16:9` / `9:16` | no |  |
| `resolution` | `720p` / `1080p` / `4k` | no |  |
| `seed` | integer | no |  |
| `character_name` | string | no |  |
| `descriptions` | string | no |  |
| `audio_id` | string | no |  |
| `name` | string | no |  |
| `voice_description` | string | no |  |
| `example_dialogue` | string | no |  |
| `callBackUrl` | string | no |  |

### gemini_omni_flash_video

Google Gemini Omni Flash 1.2 video: text or reference images/characters (3-15s), first/last frame, or edit a video (video_url), 360p-4k. With task_id it extends a finished Gemini Omni Flash 1.2 video by 3-10s.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | yes | What happens (extend: what happens next) |
| `duration` | integer | no | Seconds: 3-15 (first+last frame 3-10, extend 3-10). Default 8; not with video_url |
| `aspect_ratio` | `16:9` / `9:16` / `auto` | no | Default 16:9 |
| `resolution` | `360p` / `720p` / `1080p` / `4k` | no | Default 720p |
| `seeds` | integer | no |  |
| `image_urls` | array | no | Up to 6 reference images (extend: up to 3) |
| `character_ids` | array | no | Up to 2 Gemini Omni character IDs |
| `first_frame_url` | string | no |  |
| `last_frame_url` | string | no | Needs first_frame_url |
| `video_url` | string | no | Video to edit (MP4, <=15s); output follows its length |
| `task_id` | string | no | Extend mode: a finished gemini_omni_flash_video task (360p/720p, <=15s) to continue |
| `callBackUrl` | string | no |  |

### grok_imagine

Generate images and videos using xAI's Grok Imagine (5 modes: Image 2.0 text-to-image, Image 2.0 image-to-image, text-to-video, image-to-video, upscale). Supports synchronized audio with video.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | no | Text prompt describing the desired content (required for text modes, optional for image-to-video) |
| `image_urls` | array | no | Reference image URLs. image-to-video accepts exactly one; image-to-image accepts one to five. |
| `task_id` | string | no | Task ID from a previous Grok generation (for upscale or image-to-video from generated image) |
| `index` | integer | no | Image index from task_id (0-5, Grok generates 6 images per task) |
| `aspect_ratio` | `1:1` / `2:3` / `3:2` / `16:9` / `9:16` / `auto` | no | Aspect ratio. Image 2.0 image modes default to 1:1; image-to-image also accepts auto. |
| `mode` | `fun` / `normal` / `spicy` | no | Video generation style: fun, normal, or spicy (spicy is not available with external images) |
| `generation_mode` | `text-to-image` / `image-to-image` / `text-to-video` / `image-to-video` / `upscale` | no | Explicit mode selection. image-to-image must be explicit; otherwise image_urls auto-detects image-to-video. |
| `callBackUrl` | string | no | Optional: URL for task completion notifications |

### grok_imagine_video

Grok Imagine Video 1.5 Preview: animate an image (image_url, @image1) with first/last frame, seamless loop or up to 4 keyframes, 1-15s, up to 1080p, with audio. With task_id it extends a finished grok_imagine video by 6 or 10 seconds instead.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | no | 1.5 Preview: optional, refer to the image as @image1. Extend: required continuation instructions |
| `image_url` | string | no | 1.5 Preview: required source image (jpeg/png/webp, max 20MB) |
| `aspect_ratio` | `auto` / `1:1` / `16:9` / `9:16` / `4:3` / `3:4` / `3:2` / `2:3` | no | 1.5 Preview: default auto |
| `resolution` | `480p` / `720p` / `1080p` | no | 1.5 Preview: 480p (default), 720p, 1080p |
| `duration` | integer | no | 1.5 Preview: 1-15 seconds (default 8) |
| `first_frame_url` | string | no |  |
| `last_frame_url` | string | no |  |
| `loop_url` | string | no | Seamless loop image used as start and end frame |
| `keyframes` | array | no | Up to 4 keyframes inside the clip (timestamp_s < duration) |
| `enable_audio` | boolean | no |  |
| `nsfw_checker` | boolean | no |  |
| `task_id` | string | no | Extend mode: a successful grok_imagine text/image-to-video task_id (Kie.ai videos only) |
| `extend_at` | number | no | Extend: second in the source video where the extension starts (default 2) |
| `extend_times` | any | no | Extend: seconds to add, 6 (default) or 10 |
| `callBackUrl` | string | no |  |

### hailuo_video

Generate videos using MiniMax H3 (Hailuo 03) with text-to-video, image-to-video, or multimodal reference-to-video inputs.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | yes | Text prompt describing the desired video content |
| `imageUrl` | string | no | First-frame image URL for image-to-video mode. Cannot be combined with reference inputs. |
| `endImageUrl` | string | no | Optional last-frame image URL for image-to-video mode. Requires imageUrl. |
| `referenceImageUrls` | array | no | Reference image URLs for reference-to-video mode (up to 9 images). |
| `referenceVideoUrls` | array | no | Reference video URLs for reference-to-video mode (up to 3 videos). |
| `referenceAudioUrls` | array | no | Reference audio URLs for reference-to-video mode (up to 3 audio files). |
| `duration` | integer | yes | Video duration in seconds (4-15). |
| `aspectRatio` | `adaptive` / `21:9` / `16:9` / `4:3` / `1:1` / `3:4` / `9:16` | no | Output aspect ratio. Required for text-to-video; reference-to-video also supports adaptive. |
| `resolution` | `768p` | no | Reference-to-video output resolution. 768p has a verified rate-card formula. |
| `callBackUrl` | string | no | Optional: URL for task completion notifications (uses KIE_AI_CALLBACK_URL env var if not provided) |

### happyhorse_video

Generate HappyHorse 1.1 videos from text, one first-frame image, or up to 9 reference images. Clips are 3-15 seconds at 720p/1080p. HappyHorse 1.0 editing and unsupported fields are removed; poll for results.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `mode` | `text-to-video` / `image-to-video` / `reference-to-video` | no | HappyHorse 1.1 mode, auto-detected from image_urls or reference_image. Video editing from 1.0 is removed. |
| `prompt` | string | no | Required for text/reference-to-video, optional for image-to-video; max 4999 for text, 5000 for other modes |
| `image_urls` | array | no | Input image URL for image-to-video mode (max 1) |
| `reference_image` | array | no | Reference images for reference-to-video mode (up to 9) |
| `resolution` | `720p` / `1080p` | no | Video resolution (default: `"1080p"`) |
| `aspect_ratio` | `16:9` / `9:16` / `1:1` / `4:3` / `3:4` / `4:5` / `5:4` / `9:21` / `21:9` | no | Text/reference mode aspect ratio, default 16:9; not available in image-to-video |
| `duration` | integer | no | Duration in seconds (3-15) (default: `5`) |

### happywan_video

HappyWan video (standard or prime tier): text-to-video, first/last frame, or multimodal references (up to 50 images, 10 videos, 10 audios) with edit and extend of reference videos. 2-45s, up to 1080P, audio on by default.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | no | Prompt; refer to media as Image1, Video1, Audio1 in array order. Required unless media is given |
| `tier` | `standard` / `prime` | no | standard (happywan/video, default) or prime (happywan/video-prime) (default: `"standard"`) |
| `first_frame_url` | string | no | Start frame (not with reference_*) |
| `last_frame_url` | string | no | End frame (not with reference_*) |
| `reference_image_urls` | array | no |  |
| `reference_video_urls` | array | no | MP4/MOV, 2-45s each, total <=45s; needed for edit/extend |
| `reference_audio_urls` | array | no | MP3/WAV, 2-45s each, total <=45s |
| `reference_task_type` | `auto` / `reference` / `edit` / `extend` | no | auto (default), reference, edit (duration -1), extend |
| `resolution` | `480P` / `720P` / `1080P` | no | Default 1080P |
| `aspect_ratio` | `adaptive` / `21:9` / `16:9` / `4:3` / `1:1` / `3:4` / `9:16` | no | Default adaptive |
| `duration` | integer | no | -1 = model picks (default), or 2-45 seconds |
| `audio` | boolean | no | Generate audio (default true) |
| `output_format` | `mp4` / `mov` | no |  |
| `return_last_frame` | boolean | no |  |
| `nsfw_checker` | boolean | no |  |
| `callBackUrl` | string | no |  |

### infinitalk_lip_sync

Generate AI lip-sync talking videos using MeiGen-AI InfiniTalk. Transforms portrait image and audio into a natural talking avatar with synchronized lips, facial expressions, and head movements.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `image_url` | string | yes | URL of the portrait image to animate (JPEG, PNG, WEBP, max 10MB) |
| `audio_url` | string | yes | URL of the audio file for lip sync (MPEG, WAV, AAC, MP4, OGG, max 10MB) |
| `prompt` | string | yes | Text prompt to guide video generation (e.g., 'A young woman talking on a podcast') |
| `resolution` | `480p` / `720p` | no | Video resolution: 480p (faster, cheaper) or 720p (higher quality) (default: `"480p"`) |
| `seed` | integer | no | Random seed for reproducibility (10000-1000000) |
| `callBackUrl` | string | no | Optional: URL for task completion notifications |

### kie_upscale_video

Kie Video Upscaler: bring a video (max 60s, 50MB) to 1080P, 2K or 4K. Ratio, frame rate and audio are kept.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `video_url` | string | yes | Video to upscale (MP4, MOV, MKV; max 50MB and 60 seconds) |
| `resolution` | `1080P` / `2K` / `4K` | no | Output box, ratio is kept (default 2K) (default: `"2K"`) |
| `callBackUrl` | string | no |  |

### kling_4_5_video

Kling 4.5 Preview: 3-45s video with sound in 480p or 1080p from text or a start frame (optional end frame). draft: true makes a cheaper 480p draft; draft_task_id then renders that draft in 1080p. Set duration, otherwise up to 30 seconds are billed.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | no | Required for text-to-video, optional with first_frame_url. Max 52000 characters (English) or 22000 (other scripts) |
| `first_frame_url` | string | no | Start frame (JPG/PNG, max 30MB) -> image-to-video |
| `last_frame_url` | string | no | End frame, needs first_frame_url |
| `duration` | integer | no | 3-45 seconds. Set it to control cost: when omitted, the length stated in the prompt is used, else 30 seconds are generated and billed |
| `resolution` | `480p` / `1080p` | no | Default 1080p (480p with draft) |
| `aspect_ratio` | `auto` / `21:9` / `16:9` / `4:3` / `1:1` / `3:4` / `9:16` | no | Text-to-video only (default auto) |
| `draft` | boolean | no | Make a 480p draft that can be turned into a 1080p video within 14 days via draft_task_id |
| `draft_task_id` | string | no | Finalize mode: task_id of a succeeded draft -> same video in 1080p (billed again). Takes no other input |
| `callBackUrl` | string | no |  |

### kling_4_video

Generate videos with Kling 4.0 or Kling 4.0 Flash (variant: flash, faster, 720p, 3-20s): reference-to-video (up to 10 images, 5 videos, 7 subjects, 3 voices, or plain text) or keyframe-to-video (first, middle and last frames). 3-30s, 720p/1080p, native audio. Mode is auto-detected.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `variant` | `standard` / `flash` | no | standard (default; 3-30s, 720p/1080p) or flash (Kling 4.0 Flash: faster, 3-20s, 720p only, no voices/keyframe_urls/last_frame_url) |
| `mode` | `reference-to-video` / `keyframe-to-video` | no | Optional. Auto: first_frame_url / keyframe_urls / last_frame_url -> keyframe-to-video, else reference-to-video (also plain text-to-video) |
| `prompt` | string | yes | Prompt (max 8000 chars). Mentions: @image_1, @video_1, @<element/voice name>; keyframe mode: @first_frame, @keyframe_1, @last_frame |
| `duration` | integer | no | Duration in seconds (3-30, default 5) (default: `5`) |
| `resolution` | `720p` / `1080p` | no | Output resolution (default 720p) (default: `"720p"`) |
| `aspect_ratio` | `auto` / `16:9` / `9:16` / `1:1` / `21:9` / `4:3` / `3:4` | no | Aspect ratio. Default: auto with references/frames, else 16:9. 4:3 and 3:4 need variant flash |
| `image_urls` | array | no | reference-to-video: up to 10 reference images (@image_N) |
| `video_urls` | array | no | reference-to-video: up to 5 reference videos, 2-30s each (@video_N) |
| `keep_original_sound` | boolean | no | Keep the reference video's sound (only with video_urls) |
| `elements` | array | no | reference-to-video: up to 7 subjects (max 3 video subjects) |
| `voices` | array | no | reference-to-video: up to 3 named voices (@name) |
| `first_frame_url` | string | no | keyframe-to-video: first frame |
| `keyframe_urls` | array | no | keyframe-to-video: middle frames in order (limited by duration) |
| `last_frame_url` | string | no | keyframe-to-video: last frame |
| `callBackUrl` | string | no |  |

### kling_avatar

Generate lifelike talking avatar videos using Kuaishou Kling AI. Transforms portrait photo and audio into a realistic avatar with accurate lip-sync, emotions, and identity preservation.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `image_url` | string | yes | URL of the portrait image for avatar (JPEG, PNG, WEBP, max 10MB) |
| `audio_url` | string | yes | URL of the audio file for the avatar to speak (MPEG, WAV, AAC, MP4, OGG, max 10MB) |
| `prompt` | string | yes | Text prompt to guide video generation (emotions, expressions, scene settings) |
| `quality` | `standard` / `pro` | no | Video quality: standard (720P, faster) or pro (1080P, higher quality) (default: `"standard"`) |
| `callBackUrl` | string | no | Optional: URL for task completion notifications |

### kling_omni_video

Generate videos with Kling 3.0 Omni: text-to-video, image-to-video (first/last frame), reference-to-video (images, a video, @subjects) and transformation (restyle a video). 3-15s, up to 4K, multi-shot, native audio. Mode is auto-detected.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `mode` | `text-to-video` / `image-to-video` / `reference-to-video` / `transformation` | no | Optional. Auto: video_urls -> reference-to-video, 1-2 image_urls -> image-to-video (first/last frame), 3+ image_urls or elements -> reference-to-video, else text-to-video. transformation (restyle a video) must be set explicitly |
| `prompt` | string | yes | Video prompt (max 3072 chars). Reference subjects as @name |
| `image_urls` | array | no | image-to-video: 1 (first frame) or 2 (first + last frame). reference-to-video: up to 7 reference images (up to 4 with a video). JPG/PNG, min 300px |
| `video_urls` | array | no | Exactly 1 reference/source video (MP4/MOV, 3-15.5s, max 200MB) for reference-to-video or transformation |
| `duration` | integer | no | Duration in seconds (3-15, default 5) (default: `5`) |
| `resolution` | `720p` / `1080p` / `4k` | no | Output resolution (default 720p) (default: `"720p"`) |
| `aspect_ratio` | `16:9` / `9:16` / `1:1` / `auto` | no | 16:9, 9:16, 1:1, or auto (follow the first frame / source video). Default: auto for image-to-video and video input, else 16:9 |
| `audio` | boolean | no | Generate native audio (default false). Always false when a video is provided |
| `customize_multi_shots` | boolean | no | Use your own shots from multi_prompt |
| `prefer_multi_shots` | boolean | no | Let Kling split the prompt into shots automatically |
| `multi_prompt` | array | no | Up to 6 shots (prompt + duration); total <= 15s. Needs customize_multi_shots=true |
| `elements` | array | no | Subjects (characters, objects) referenced as @name in the prompt |
| `callBackUrl` | string | no |  |

### kling_video

Generate videos using Kling 3.0 AI - supports 3-15s flexible duration, native multilingual audio, multi-shot storytelling, character elements, and std/pro quality modes

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | yes | Text prompt describing the desired video content (max 5000 characters). For audio: use [Character name, voice style] format for dialogue |
| `image_urls` | array | no | Up to 2 image URLs: first = start frame, second = end frame (optional - if not provided, uses text-to-video) |
| `duration` | string | no | Duration of video in seconds (3-15) (default: `"5"`) |
| `aspect_ratio` | `16:9` / `9:16` / `1:1` | no | Aspect ratio of video (text-to-video mode only) (default: `"16:9"`) |
| `mode` | `std` / `pro` | no | Quality mode: 'std' for standard (faster, cheaper), 'pro' for professional quality (default: `"std"`) |
| `sound` | boolean | no | Enable native audio generation including multilingual speech, sound effects, and ambient sound. Pricing: with audio is 2x credits (default: `false`) |
| `multi_shots` | boolean | no | Enable multi-shot mode for cinematic storytelling with multiple scenes (requires multi_prompt) (default: `false`) |
| `multi_prompt` | array | no | Array of shot definitions for multi-shot mode. Each shot has a prompt and duration (1-12s) |
| `kling_elements` | array | no | Character/object elements for consistent identity across shots. Provide name, description, and reference images/videos |
| `callBackUrl` | string | no | Optional: URL for task completion notifications (uses KIE_AI_CALLBACK_URL env var if not provided) |

### longcat_avatar

LongCat Avatar 1.6: a talking-head video from one image and a speech audio (1-180s, lip sync), 480p or 720p.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `image_url` | string | yes | One speaking subject (person, cartoon or 3D); JPG/PNG/WEBP, min 256px |
| `audio_url` | string | yes | Speech audio, 1-180s; the video is as long as the audio |
| `prompt` | string | no | Optional expression/motion direction (English recommended) |
| `resolution` | `480p` / `720p` | no | 480p or 720p (default) |
| `seed` | integer | no |  |
| `nsfw_checker` | boolean | no |  |
| `callBackUrl` | string | no |  |

### ltx_video

LTX 2.5 video with sound: text-to-video, image-to-video (image_url) or, with the fast tier, audio-to-video (audio_url drives the video, e.g. a talking portrait). Fast: 6-20s, up to 1440p. Pro: 6-10s, 720p/1080p.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | yes | Scene, action, camera and sound. Text in quotes is spoken. Use "Shot 1: ... Shot 2: ..." for multi-shot |
| `tier` | `fast` / `pro` | no | fast (default; up to 20s, 1440p, audio-to-video) or pro (6-10s, 720p/1080p) (default: `"fast"`) |
| `image_url` | string | no | First frame -> image-to-video (sets the aspect ratio) |
| `audio_url` | string | no | Fast only: soundtrack -> audio-to-video (e.g. talking portrait with image_url). Video length follows the audio |
| `resolution` | `720p` / `1080p` / `1440p` | no | 720p, 1080p (default), 1440p (fast only) |
| `fps` | any | no | 24 (default), 25, 48, 50. 48/50 fps limit duration to 10s |
| `duration` | number | no | Seconds: 6-20 in steps of 2 (default 10; pro 6/8/10). Audio-to-video: 2-20, default = audio length |
| `aspect_ratio` | `16:9` / `9:16` / `1:1` / `3:2` / `2:3` | no | Text-to-video only (default 16:9) |
| `seed` | integer | no |  |
| `callBackUrl` | string | no |  |

### magi_video

MAGI-2: 1080p video with synchronized dialogue, effects and ambience (4-30s) from text, a first/last frame, or references (10 images, 5 videos, 5 audios). Mode is auto-detected.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | yes | Subjects, action, camera and sound; put dialogue in quotes |
| `first_frame_url` | string | no | Start frame -> image-to-video (output keeps its ratio) |
| `last_frame_url` | string | no | End frame, needs first_frame_url |
| `reference_image_urls` | array | no |  |
| `reference_video_urls` | array | no | MP4/MOV, 2-30s each, total <=30s |
| `reference_audio_urls` | array | no | MP3/WAV, 2-30s each, total <=30s |
| `duration` | integer | no | 4-30 seconds (default 5) (default: `5`) |
| `aspect_ratio` | `21:9` / `16:9` / `4:3` / `1:1` / `3:4` / `9:16` | no | Default 16:9; not with first_frame_url |
| `generate_audio` | boolean | no | Default true |
| `seed` | integer | no |  |
| `callBackUrl` | string | no |  |

### muse_video

Muse Video 2.0: 720p video with sound (4-30s) from text, from references (up to 20 images, 5 videos, 5 audios, mentioned as @Image1 / @Video1 / @Audio1), or as the continuation of a previous shot. Usually takes 1-7 minutes.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | yes | Video description. Refer to media as @Image1, @Video1, @Audio1 (case-sensitive, array order), e.g. "use @Image1 as the first frame". With previous_video describe only what happens next and call it "the previous video" |
| `reference_images` | array | no | Up to 20 images, mentioned as @Image1, @Image2 ... |
| `reference_videos` | array | no | Up to 5 MP4/MOV, together <=30s, mentioned as @Video1 ... |
| `reference_audios` | array | no | Up to 5 WAV/MP3/OGG/FLAC/M4A, mentioned as @Audio1 ... |
| `previous_video` | string | no | Continue this shot; the result is a new clip, not the two clips joined |
| `ratio` | `16:9` / `9:16` / `1:1` / `4:3` / `3:4` / `21:9` / `auto` | no | Aspect ratio (default 16:9; auto = model picks from prompt) |
| `duration` | integer | no | 4-30 seconds, or -1 = model picks (default about 10) |
| `nsfw_checker` | boolean | no |  |
| `callBackUrl` | string | no |  |

### omnihuman_2_video

OmniHuman 2.0 (ByteDance): animate one portrait or character image with a driving audio (4-300s) into a talking, moving video with lip sync.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `image_url` | string | yes | One portrait/character image (jpeg/png/webp..., <30MB, ratio 0.4-2.5, 300-6000px) |
| `audio_url` | string | yes | Driving audio, 4-300s, wav or mp3, <15MB |
| `prompt` | string | no | Optional direction (zh, en, ja, ko, es-MX, id) |
| `enable_watermark` | boolean | no | Kie.ai default is true (adds a watermark); set false to remove it |
| `callBackUrl` | string | no |  |

### omnihuman_video

Animate a portrait, pet, or character from an image and audio using ByteDance OmniHuman 1.5.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `image_url` | string | yes | Portrait image URL to animate |
| `audio_url` | string | yes | Audio URL that drives the animation |
| `mask_url` | array | no |  |
| `prompt` | string | no |  |
| `output_resolution` | `720` / `1080` | no |  (default: `"1080"`) |
| `pe_fast_mode` | boolean | no |  (default: `false`) |
| `seed` | integer | no |  (default: `-1`) |
| `callBackUrl` | string | no |  |

### pixverse_video

Generate videos with PixVerse V7 (default; 3-60s, up to 2K) or V6 Max (version: v6-max): text-to-video, image-to-video (one start image) or, with V7, reference-to-video (Fusion: up to 30 images, 5 videos, 5 audios called @ref_name). Optional native audio.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `version` | `v7` / `v6-max` | no | v7 (default; 3-60s, up to 2K, reference mode) or v6-max (1-15s, seed) (default: `"v7"`) |
| `prompt` | string | yes | Video prompt (v7 max 20000, v6-max max 5000 chars). Reference mode: call refs as @ref_name |
| `image_url` | string | no | Optional start image -> image-to-video (JPG/PNG/WebP, max 20MB). Output follows the image's aspect ratio |
| `image_references` | array | no | v7 reference-to-video (Fusion): up to 30 {image_url, ref_name} |
| `video_references` | array | no | v7 reference-to-video: up to 5 {video_url, ref_name}, 3-30s, total <=30s |
| `audio_references` | array | no | v7 reference-to-video: up to 5 {audio_url, ref_name}; needs an image or video reference |
| `aspect_ratio` | `16:9` / `4:3` / `1:1` / `3:4` / `9:16` / `2:3` / `3:2` / `21:9` / `auto` | no | Text/reference-to-video (default 16:9; auto only in reference mode); ignored with image_url |
| `quality` | `360p` / `480p` / `540p` / `720p` / `1080p` / `2k` | no | Output quality (default 720p). v7: 480p/720p/1080p/2k; v6-max: 360p/540p/720p/1080p (default: `"720p"`) |
| `duration` | integer | no | Duration in seconds (v7 3-60, v6-max 1-15, default 5) (default: `5`) |
| `generate_audio` | boolean | no | Generate native synced audio (default false) (default: `false`) |
| `seed` | integer | no | v6-max only |
| `callBackUrl` | string | no |  |

### runway_aleph_video

Transform videos using Runway Aleph video-to-video generation with AI-powered editing

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | yes | Text prompt describing the desired video transformation (max 1000 characters) |
| `videoUrl` | string | yes | URL of the input video to transform |
| `waterMark` | string | no | Watermark text to add to the video (default: `""`) |
| `uploadCn` | boolean | no | Whether to upload to China servers (default: `false`) |
| `aspectRatio` | `16:9` / `9:16` / `4:3` / `3:4` / `1:1` / `21:9` | no | Aspect ratio of the output video (default: `"16:9"`) |
| `seed` | integer | no | Random seed for reproducible results (1-999999) |
| `referenceImage` | string | no | URL of reference image for style guidance |
| `callBackUrl` | string | no | Optional: URL for task completion notifications (uses KIE_AI_CALLBACK_URL env var if not provided) |

### seedance_2_6_video

ByteDance Seedance 2.6 (up to 4k) or 2.6 Flash (variant: flash, up to 1080p): 4-30s video with audio from text, first/last frame, or references (images, videos, audio), including edit and extend of a reference video.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | no | Prompt (required unless media is given) |
| `variant` | `standard` / `flash` | no | standard = Seedance 2.6 (up to 4k, 30 images, 10 videos, 10 audios); flash = Seedance 2.6 Flash (up to 1080p, 10 images, 5 videos, 5 audios) (default: `"standard"`) |
| `first_frame_url` | string | no | Start frame: image URL or asset://id (not with reference_*) |
| `last_frame_url` | string | no | End frame, needs first_frame_url |
| `reference_image_urls` | array | no | jpeg/png/webp: up to 30 (flash: 10) |
| `reference_video_urls` | array | no | mp4/mov/mkv, 2-30s each, total <=30s: up to 10 (flash: 5) |
| `reference_audio_urls` | array | no | wav/mp3/aac/ogg, 2-30s each, total <=30s: up to 10 (flash: 5) |
| `omni_reference_task_type` | `auto` / `reference` / `edit` / `extend` | no | References only. edit/extend change or continue the reference video; edit keeps its length (video 4-30s) |
| `generate_audio` | boolean | no | Default true |
| `resolution` | `720p` / `1080p` / `4k` | no | Default 720p; 4k only with variant standard |
| `aspect_ratio` | `1:1` / `4:3` / `3:4` / `16:9` / `9:16` / `21:9` / `adaptive` | no | Default adaptive |
| `duration` | integer | no | 4-30 seconds (default 5), or -1 = model picks |
| `output_format` | `mp4` / `mov` | no |  |
| `return_last_frame` | boolean | no | Also return the last frame as JPEG (lastFrameUrl) |
| `web_search` | boolean | no |  |
| `nsfw_checker` | boolean | no |  |
| `callBackUrl` | string | no |  |

### seedance_flash_video

ByteDance Seedance 2.5 Flash: fast, cheaper video (480p/720p, 4-30s, audio) from text, first/last frame or references (images, videos, audio; edit/extend). With draft_task_id it instead renders a Seedance 2.5 draft (from bytedance_seedance_video) in final 1080p or 4k.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | no | Prompt (required for text-to-video) |
| `first_frame_url` | string | no | Image URL or asset://id (not with references) |
| `last_frame_url` | string | no | Needs first_frame_url |
| `reference_image_urls` | array | no |  |
| `reference_video_urls` | array | no | 480p/720p, 2-30s each, total <=30s |
| `reference_audio_urls` | array | no |  |
| `omni_reference_task_type` | `auto` / `reference` / `edit` / `extend` | no | References only; edit/extend need aspect_ratio adaptive, edit needs duration -1 |
| `generate_audio` | boolean | no | Default true |
| `resolution` | `480p` / `720p` / `1080p` / `4k` | no | Flash: 480p or 720p (default). Draft finalize: 1080p (default) or 4k |
| `aspect_ratio` | `1:1` / `4:3` / `3:4` / `16:9` / `9:16` / `21:9` / `adaptive` | no | Default adaptive; frames only adaptive |
| `duration` | integer | no |  |
| `output_format` | `mp4` / `mov` | no |  |
| `return_last_frame` | boolean | no |  |
| `web_search` | boolean | no |  |
| `nsfw_checker` | boolean | no |  |
| `draft_task_id` | string | no | Draft finalize mode: task_id of a Seedance 2.5 draft (bytedance_seedance_video with draft) from the last 7 days -> render it in 1080p/4k |
| `callBackUrl` | string | no |  |

### topaz_upscale_video

Upscale and enhance a video with Topaz (1x, 2x or 4x). Input MP4, MOV or MKV up to 50MB.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `video_url` | string | yes | Video URL to upscale (MP4, MOV or MKV, max 50MB) |
| `upscale_factor` | `1` / `2` / `4` | no | Upscale factor (default 2). 1 = enhance without enlarging (default: `"2"`) |
| `callBackUrl` | string | no |  |

### veo3_generate_video

Generate professional-quality videos using Google's Veo3 API

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | yes | Text prompt describing desired video content |
| `imageUrls` | array | no | Image URLs for image-to-video generation: 1 image (video unfolds around it) or 2 images (first=start frame, second=end frame) |
| `model` | `veo3` / `veo3_fast` | no | Model type: veo3 (quality) or veo3_fast (cost-efficient) (default: `"veo3"`) |
| `watermark` | string | no | Watermark text to add to video |
| `aspectRatio` | `16:9` / `9:16` / `Auto` | no | Video aspect ratio (16:9 supports 1080P) (default: `"16:9"`) |
| `seeds` | integer | no | Random seed for consistent results |
| `callBackUrl` | string | no | Callback URL for task completion notifications |
| `enableFallback` | boolean | no | Enable fallback mechanism for content policy failures (Note: fallback videos cannot use 1080P endpoint) (default: `false`) |
| `enableTranslation` | boolean | no | Auto-translate prompts to English for better results (default: `true`) |

### veo3_get_1080p_video

Get 1080P high-definition version of a Veo3 video (not available for fallback mode videos)

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `task_id` | string | yes | Veo3 task ID to get 1080p video for |
| `index` | integer | no | Video index (optional, for multiple video results) |

### vidu_video

Generate videos with Vidu Q4: image-to-video (one start image) or reference-to-video (up to 15 reference images and 3 voice clips). 3-16s, up to 4K, audio on by default.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | no | Prompt (max 20000 chars). Required for reference-to-video; refer to inputs as 'reference image 2' |
| `image_url` | string | no | Start image -> image-to-video (JPG/PNG/WebP, max 50MB) |
| `reference_image_urls` | array | no | 1-15 reference images -> reference-to-video |
| `reference_audio_urls` | array | no | reference-to-video: up to 3 MP3 voice clips (3-12s each) |
| `duration` | integer | no | Duration in seconds (3-16, default 5) (default: `5`) |
| `resolution` | `540p` / `720p` / `1080p` / `2k` / `4k` | no | Output resolution (default 720p) (default: `"720p"`) |
| `audio` | boolean | no | Dialogue and sound effects (default true) (default: `true`) |
| `aspect_ratio` | `16:9` / `9:16` / `1:1` / `4:3` / `3:4` | no | reference-to-video only (default 16:9) |
| `callBackUrl` | string | no |  |

### wan_animate

Animate static images or replace characters in videos using Alibaba's Wan 2.2 Animate models with motion transfer and seamless environmental integration

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `video_url` | string | yes | URL of the reference video (MP4, QUICKTIME, X-MATROSKA, max 10MB, max 30 seconds) |
| `image_url` | string | yes | URL of the character image (JPEG, PNG, WEBP, max 10MB). Will be resized and center-cropped to match video aspect ratio. |
| `mode` | `animate` / `replace` | no | Animation mode: 'animate' transfers motion/expressions from video to image, 'replace' swaps the character in video with the image (default: `"animate"`) |
| `resolution` | `480p` / `580p` / `720p` | no | Output resolution: 480p, 580p, or 720p (default: `"480p"`) |
| `callBackUrl` | string | no | Optional: URL for task completion notifications (uses KIE_AI_CALLBACK_URL env var if not provided) |

### wan_video

Generate videos using Alibaba Wan 3.0 standard or high-speed Prime with text, first/last frames, images, videos, audio, documents, or webpage references

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `model` | `wan/3-0-video` / `wan/3-0-video-prime` | no | Wan 3.0 standard or high-speed Prime (default: `"wan/3-0-video"`) |
| `prompt` | string | no | Text prompt for video generation (max 20000 characters). Required when no media reference is provided. |
| `first_frame_url` | string | no | URL of the first-frame image (cannot be mixed with reference_*_urls) |
| `last_frame_url` | string | no | URL of the last-frame image; requires first_frame_url |
| `reference_image_urls` | array | no | Reference image URLs mapped to Image1, Image2, and so on (up to 10) |
| `reference_video_urls` | array | no | Reference video URLs mapped to Video1, Video2, and so on (up to 5) |
| `reference_audio_urls` | array | no | Reference audio URLs mapped to Audio1, Audio2, and so on (up to 5) |
| `reference_file_urls` | array | no | Public document URL for file-to-video generation (maximum 1) |
| `reference_link_urls` | array | no | Public webpage URL for link-to-video generation (maximum 1) |
| `resolution` | `480P` / `720P` / `1080P` | no | Video resolution (default: `"1080P"`) |
| `aspect_ratio` | `adaptive` / `16:9` / `4:3` / `1:1` / `3:4` / `9:16` | no | Aspect ratio of the generated video (default: `"adaptive"`) |
| `duration` | any | no | Duration in seconds (2-30), or -1 for smart duration (default: `5`) |
| `audio` | boolean | no | Whether the generated video includes an audio track (default: `true`) |
| `seed` | integer | no | Random seed for reproducible results (0-2147483647) |
| `nsfw_checker` | boolean | no | Enable NSFW content filter |
| `callBackUrl` | string | no | Optional: URL for task completion notifications |

## Audio tools

### elevenlabs_dialogue

Multi-voice dialogue with ElevenLabs v3 (text-to-dialogue): several lines with different voices, audio tags like [laughs], 70+ languages, up to 5000 characters.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `dialogue` | array | yes | Dialogue lines in order; total text max 5000 characters |
| `stability` | any | no | 0 creative, 0.5 natural (default), 1 robust (default: `0.5`) |
| `language_code` | string | no | ISO language code, e.g. de, en. Omit for auto-detect |
| `callBackUrl` | string | no |  |

### elevenlabs_tts

Generate speech from text using ElevenLabs TTS models (Turbo 2.5 by default, with optional Multilingual v2 support)

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `text` | string | yes | The text to convert to speech (max 5000 characters) |
| `model` | `turbo` / `multilingual` | no | TTS model to use - turbo (faster, default) or multilingual (supports context) (default: `"turbo"`) |
| `voice` | `Rachel` / `Aria` / `Roger` / `Sarah` / `Laura` / `Charlie` / `George` / `Callum` / `River` / `Liam` / `Charlotte` / `Alice` / `Matilda` / `Will` / `Jessica` / `Eric` / `Chris` / `Brian` / `Daniel` / `Lily` / `Bill` | no | Voice to use for speech generation (default: `"Rachel"`) |
| `stability` | number | no | Voice stability (0-1, step 0.01) (default: `0.5`) |
| `similarity_boost` | number | no | Similarity boost (0-1, step 0.01) (default: `0.75`) |
| `style` | number | no | Style exaggeration (0-1, step 0.01) (default: `0`) |
| `speed` | number | no | Speech speed (0.7-1.2, step 0.01) (default: `1`) |
| `timestamps` | boolean | no | Whether to return timestamps for each word (default: `false`) |
| `previous_text` | string | no | Text that came before current request (multilingual model only, max 5000 characters) (default: `""`) |
| `next_text` | string | no | Text that comes after current request (multilingual model only, max 5000 characters) (default: `""`) |
| `language_code` | string | no | Language code (ISO 639-1) for language enforcement (turbo model only) (default: `""`) |
| `callBackUrl` | string | no | Optional: URL for task completion notifications (uses KIE_AI_CALLBACK_URL env var if not provided) |

### elevenlabs_tts_v4

ElevenLabs Eleven v4 text-to-speech (turbo: low-latency v4 Turbo): text + voice or a multi-voice dialogue, audio tags like [laughs], 90+ languages, free audio effects (radio/phone filter, background noise, room reverb, distance, pan).

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `turbo` | boolean | no | true = Eleven v4 Turbo (low latency); default false = Eleven v4 |
| `text` | string | no | Text to speak (max 10000). Audio tags like [laughs], [whispers] work |
| `voice` | string | no | Voice name or ID: Adam, Alice, Bill, Brian, Callum, Charlie, Chris, Daniel, Eric, George, Harry, Jessica, Laura, Liam, Lily, Matilda, River, Roger, Sarah, Will |
| `dialogue` | array | no | Multi-voice dialogue instead of text+voice; combined text <= 10000 |
| `stability` | number | no | 0-1 (default 0.5) |
| `similarity_boost` | number | no | 0-1 (default 0.75) |
| `language_code` | string | no | ISO code like de, en, fr; omit for auto-detect |
| `audio_effects` | object | no | Free audio effects: filter, background noise, room, distance, pan |
| `callBackUrl` | string | no |  |

### elevenlabs_ttsfx

Generate sound effects from text descriptions using ElevenLabs Sound Effects v2 model

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `text` | string | yes | The text describing the sound effect to generate (max 5000 characters) |
| `loop` | boolean | no | Whether to create a sound effect that loops smoothly (default: `false`) |
| `duration_seconds` | number | no | Duration in seconds (0.5-22). If not specified, optimal duration will be determined from prompt |
| `prompt_influence` | number | no | How closely to follow the prompt (0-1). Higher values mean less variation (default: `0.3`) |
| `output_format` | `mp3_22050_32` / `mp3_44100_32` / `mp3_44100_64` / `mp3_44100_96` / `mp3_44100_128` / `mp3_44100_192` / `pcm_8000` / `pcm_16000` / `pcm_22050` / `pcm_24000` / `pcm_44100` / `pcm_48000` / `ulaw_8000` / `alaw_8000` / `opus_48000_32` / `opus_48000_64` / `opus_48000_96` / `opus_48000_128` / `opus_48000_192` | no | Output format of the generated audio (default: `"mp3_44100_192"`) |
| `callBackUrl` | string | no | Optional: URL for task completion notifications (uses KIE_AI_CALLBACK_URL env var if not provided) |

### gemini_tts

Text-to-speech and multi-speaker dialogue with Google Gemini TTS (3.8 Flash, 3.8 Flash Lite, 3.1 Flash, 2.5 Pro). 30-70 voices, inline emotion tags, voice clone (3.8). Output WAV. Use text + voice_name for one speaker.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `model` | `google/gemini-3-8-flash-tts` / `google/gemini-3-8-flash-lite-tts` / `google/gemini-3-1-flash-tts` / `google/gemini-2-5-pro-tts` | no | Gemini TTS model (default 3.8 Flash: 70 voices, voice clone, inline tags like <laugh>). 3.1 Flash / 2.5 Pro: 30 voices with accent, style, pace (default: `"google/gemini-3-8-flash-tts"`) |
| `text` | string | no | Shortcut for one speaker: the text to speak (instead of dialogue_turns) |
| `voice_name` | string | no | Shortcut voice for the single speaker |
| `speakers` | array | no | Speakers for multi-speaker dialogue |
| `dialogue_turns` | array | no | Ordered dialogue turns |
| `temperature` | number | no | 0-2 (default 1) |
| `scene` | string | no | 3.1 / 2.5 only: scene description |
| `sample_context` | string | no | 3.1 / 2.5 only: overall tone |
| `filler_words` | boolean | no | 3.8 only, two speakers: add natural filler words |
| `callBackUrl` | string | no |  |

### nemotron_transcribe

NVIDIA Nemotron 3.5 Transcribe: speech-to-text for audio or video URLs (up to 60 min), optional word timestamps with speaker labels, or translation (target_language). The text is in the task result (resultObject.text).

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `audio_url` | string | yes | Public audio or video URL (MP3, WAV, M4A, FLAC, OGG, WEBM, MP4, MOV), <=60 min, <=200MB |
| `timestamps` | boolean | no | Word timestamps and speaker labels (not with target_language) |
| `target_language` | `en` / `zh` / `ja` / `ko` / `fr` / `de` / `es` / `pt` / `it` / `ru` / `nl` / `pl` / `cs` / `sk` / `hi` / `bg` / `hr` / `da` / `et` / `fi` / `hu` / `lv` / `lt` / `ro` / `sl` / `sv` / `th` / `uk` / `ar` / `el` / `he` / `mt` | no | Translate the transcript (to or from English works best) |
| `callBackUrl` | string | no |  |

### seed_audio

ByteDance Seed Audio 1.5. Auto mode: prompt only -> text-to-audio (speech with scene sound; quote the exact words), video_url + prompt -> soundtrack for a video, video_url + target_language -> dub the video's speech into 30 languages, audio_url -> split audio into speech, sound effects and music tracks.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | no | Text/video-to-audio: the exact words to speak in quotes, e.g. Woman (warm): "Hello!". Timeline syntax allowed (00:02-00:05 ...). Separation: optional description of the tracks wanted |
| `video_url` | string | no | MP4/MOV (4-360s, 480p-1080p) -> video-to-audio soundtrack, or video dubbing with target_language |
| `target_language` | `zh` / `en` / `ja` / `ko` / `de` / `fr` / `pt-BR` / `th` / `id` / `vi` / `ms` / `fil` / `it` / `ru` / `nl` / `pl` / `tr` / `sv` / `es-ES` / `es-MX` / `ar` / `pt-PT` / `fi` / `da` / `no` / `cs` / `hu` / `el` / `ro` / `hi` | no | Video dubbing: translate the video's Chinese/English speech into this language (e.g. de, en, es-ES) |
| `audio_url` | string | no | MP3/WAV (2-360s) -> audio separation into speech, sound effects and music tracks |
| `reference_audio_urls` | array | no | Text/video-to-audio: up to 6 MP3/WAV voice references (2-30s each); refer to them in the prompt in order |
| `reference_image_url` | string | no | Text-to-audio only: one scene image (not with reference_audio_urls) |
| `output_format` | `mp3` / `wav` | no | Output audio format (default mp3) (default: `"mp3"`) |
| `callBackUrl` | string | no |  |

### suno_generate_music

Generate music using Suno V6, V6 Mini, or V6 Wild with lyrics, style, personas, and non-custom media references. Older versions are removed.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | no | Optional lyrics fallback in custom mode; core idea in non-custom mode (max 3000 chars). Prompt alone is not sufficient. |
| `lyrics` | string | no | Lyrics, up to 5000 characters; takes priority over prompt in custom mode |
| `image_urls` | array | no | Non-custom mode image references, up to 5 |
| `video_urls` | array | no | Non-custom mode video reference, up to 1 |
| `audio_urls` | array | no | Non-custom mode audio references; all attachments together must not exceed 10 |
| `customMode` | boolean | yes | Custom mode requires title and at least one of style, lyrics, or negativeTags. Non-custom mode requires style, lyrics, or media references. |
| `instrumental` | boolean | yes | Generate instrumental music (no lyrics). In custom mode: if true, only style and title required; if false, prompt used as exact lyrics |
| `model` | `V6` / `V6_MINI` / `V6_WILD` | no | AI model version for generation (default: `"V6"`) |
| `callBackUrl` | string | no | URL to receive task completion updates (optional, will use KIE_AI_CALLBACK_URL env var if not provided) |
| `style` | string | no | Music style/genre, up to 1000 characters |
| `title` | string | no | Track title (required in custom mode, max 80 chars) |
| `duration` | number | no | Requested track duration in seconds, 10-360, custom mode only; provider default is 20 |
| `negativeTags` | string | no | Music styles to exclude |
| `variety` | integer | no | Custom mode variation, 0-4; provider default is 1 |
| `personaId` | string | no | Existing persona or voice ID |
| `personaModel` | `style_persona` / `voice_persona` | no | Persona model |
| `vocalGender` | `m` / `f` | no | Vocal gender preference (optional, only effective in custom mode) |
| `styleWeight` | number | no | Strength of style adherence (optional, range 0-1, up to 2 decimal places) |
| `weirdnessConstraint` | number | no | Controls experimental/creative deviation (optional, range 0-1, up to 2 decimal places) |
| `audioWeight` | number | no | Balance weight for audio features (optional, range 0-1, up to 2 decimal places) |

## Utility tools

### finalize_upload

Finalize staged widget media server-side and upload it to Kie.ai. App-only helper; public capabilities never enter model content.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `app_grant` | string | yes | Short-lived widget grant |
| `media_id` | string | yes | Opaque media ID returned after browser upload |

### get_task_status

Get the status of a generation task with intelligent polling guidance. Returns task status, results, and recommended polling strategy (interval, timing, next steps) based on task type (image/video/audio).

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `task_id` | string | yes | Task ID to check status for |

### get_upload_url

Create short-lived capability URLs for a browser or HTTP client to upload media to this MCP server. Available only when Streamable HTTP storage is explicitly configured.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `app_grant` | string | yes | Short-lived widget grant |
| `filename` | string | yes | Original filename shown in download metadata |
| `content_type` | `image/jpeg` / `image/png` / `image/webp` / `video/mp4` / `video/webm` / `video/quicktime` / `audio/mpeg` / `audio/wav` / `audio/x-wav` / `audio/ogg` / `audio/aac` / `audio/mp4` | yes | Declared media MIME type; bytes are checked after upload |
| `size` | integer | yes | Exact upload size in bytes, maximum 25 MiB |

### list_models

List source-backed catalog models. Filter by words from capabilities, model names, or descriptions.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `filter` | string | no | Optional text or capability filter, for example: lip sync |

### list_tasks

List recent tasks with their status

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `limit` | integer | no | Maximum number of tasks to return (default: `20`) |
| `status` | `pending` / `processing` / `completed` / `failed` | no | Filter by status |

### prepare_media_generation

Prepare one to six validated media generations, resolve safe defaults and pricing, persist a caller-context-bound plan, then request host approval when the transport supports it without calling a provider.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `items` | array | yes | One to six independent generation requests |
| `defaultProfile` | `safe` | no | Optional explicit safe default policy. The current catalog policy is safe. |
| `maxConcurrency` | integer | no | Maximum concurrent task creates for this plan (1-4, default 4) |
| `expiresInSeconds` | integer | no | Plan expiry in seconds (60-3600, default 900) |

### submit_media_generation

Submit a single unexpired, unchanged plan approved in this caller context exactly once. The persisted approval state is the authorization boundary; the plan hash detects accidental mutation only. The stored plan controls a maximum of four concurrent task creates.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `planId` | string | yes | Approved plan ID to submit exactly once |
| `approve` | string | no | Chat approval fallback for clients without form elicitation: must equal planId. Pass it only after the user saw the full plan with price and said yes in chat for this exact plan. |

### upload_file

Upload validated media directly to Kie.ai from Base64 or a CLI-approved local file path. Arbitrary URL imports are intentionally unsupported to avoid delegated SSRF.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `file_base64` | string | no | Base64 media bytes or a data URL (maximum 10 MiB decoded) |
| `file_path` | string | no | CLI-only local media path. Requires KIE_CLI_UPLOAD_ROOTS and is unavailable to MCP adapters |
| `file_name` | string | no | Optional output filename including extension |
| `content_type` | string | no | MIME type for raw Base64; data URLs provide it inline |

### upload_widget

Open a secure file picker for uploading local media. MCP Apps hosts render the inline widget; other clients receive instructions for upload_file.

#### Parameters

_This tool takes no parameters._

### wait_for_task

Wait for a generation task to complete in a single call, so you don't have to poll get_task_status repeatedly. Pass the task_id returned by any generation tool: it blocks until the result is ready (or the timeout) and returns the final URLs, streaming progress meanwhile. By default it polls the Kie API directly (no setup); if a callback rendezvous is configured (KIE_AI_RESULT_URL, rendezvous_url, or a KIE_AI_CALLBACK_URL ending in /kie/callback) it waits on that instead. Tip for long jobs: clients should enable resetTimeoutOnProgress with a generous maxTotalTimeout.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `task_id` | string | yes | Task ID returned by a generation tool to wait for |
| `timeout_seconds` | integer | no | Max seconds to wait before giving up (default: `180`) |
| `interval_seconds` | integer | no | Seconds between status checks while waiting (default: `5`) |
| `rendezvous_url` | string | no | Optional callback rendezvous result base URL (e.g. https://felo-workers.felo.workers.dev/kie/result). Omit to poll the Kie API directly (the default). When set, or when KIE_AI_RESULT_URL / a KIE_AI_CALLBACK_URL ending in /kie/callback is configured, it waits on the rendezvous instead |

