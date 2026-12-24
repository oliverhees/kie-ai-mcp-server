# Fork models, December 2026 round

Read from docs.kie.ai on 2026-12-15. All endpoints: `POST /api/v1/jobs/createTask` with `{model, input, callBackUrl?}`; results via `/api/v1/jobs/recordInfo` (`resultJson.resultUrls`). No page states numeric prices, so plan prices stay `unknown`.

| Tool | Model id(s) | Source |
|------|-------------|--------|
| `nano_banana_3_image` | `nano-banana-3`, `nano-banana-3-upscale`, `nano-banana-3-segment`, `nano-banana-3-layer-decomposition` | /market/google/nano-banana-3 (+ -upscale, -segment, -layer-decomposition) |
| `seedream_5_5_image` | `seedream/5-5-text-to-image`, `seedream/5-5-image-to-image`, `seedream/5-5-layer-decomposition` | /market/seedream/5-5-* |
| `kling_image` | `kling-4-0/image`, `kling-4-0/long-image` | /market/kling-4-0/image, /market/kling-4-0/long-image |
| `gpt_image_2_6` | `gpt-image-2-6/{flare,sunburst,economy}-{text-to-image,image-to-image}` | /market/gpt/gpt-image-2-6-* |
| `minimax_h3_image` | `minimax-h3/text-to-image`, `minimax-h3/image-edit` | /market/minimax-h3/* |
| `kling_4_video` (flash) | `kling-4.0/flash-keyframe-to-video`, `kling-4.0/flash-reference-to-video` | /market/kling/v4-flash-* |
| `pixverse_video` (v7) | `pixverse-v7/{text,image,reference}-to-video` | /market/pixverse/v7-* |
| `seedance_flash_video` | `bytedance/seedance-2-5-flash`, `bytedance/seedance-2-5-draft` | /market/bytedance/seedance-2-5-flash, -draft |
| `gemini_omni_flash_video` | `google/gemini-omni-flash-1-2`, `google/gemini-omni-flash-1-2-extend` | /market/google/gemini-omni-flash-1-2(-extend) |
| `grok_imagine_video` | `grok-imagine-video-1-5-preview`, `grok-imagine/extend` | /market/grok-imagine/1-5-preview, /extend |
| `ltx_video` | `ltx/2-5-{fast,pro}-{text,image}-to-video`, `ltx/2-5-fast-audio-to-video` | /market/ltx/2-5-* |
| `happywan_video` | `happywan/video`, `happywan/video-prime` | /market/happywan/* |
| `omnihuman_2_video` | `omnihuman-2-0` (`image_urls: [one]`, `audio_url`) | /market/omnihuman-2-0 |
| `longcat_avatar` | `longcat/avatar-1-6` | /market/longcat/avatar-1-6 |
| `seed_audio` | `bytedance/seed-audio-1-5-{text-to-audio,video-to-audio,video-dubbing,audio-separation}` | /market/bytedance/seed-audio-1-5-* |
| `elevenlabs_tts_v4` | `elevenlabs/text-to-speech-v4`, `elevenlabs/text-to-speech-v4-turbo` | /market/elevenlabs/text-to-speech-v4(-turbo) |
| `nemotron_transcribe` | `nvidia/nemotron-3-5-transcribe` (text in `resultObject.text`) | /market/nvidia/nemotron-3-5-transcribe |

## Contract notes

- Seed Audio: fields a mode does not use must be omitted (an empty string is a 422). Dubbing source speech must be Chinese or English.
- Seedream 5.5: text-to-image needs a fixed `aspect_ratio` (no `auto`); `3K` needs a fixed ratio; transparent background needs png.
- Nano Banana 3: `mask_url` needs `image_input`, `aspect_ratio: auto`, no `background`, no `video_url`.
- Kling 4.0 Flash: 3-20s, 720p only; keyframe mode takes only `first_frame_url`, no `auto` ratio; no standalone `voices`.
- PixVerse V7: 3-60s, quality 480p/720p/1080p/2k, no `seed`; reference mode needs an image or video reference.
- Grok Imagine 1.5 Preview: `image_urls` (one) is required; `extend_times` is the string `"6"` or `"10"`.
- Gemini Omni Flash 1.2: field is `seeds` (10000-99999); video edit uses `video_list` and no `duration`.
- GPT Image 2.6 Economy: `frame_count` is a string enum (`"4"`, `"9"`, ...); only 1K output.
- ElevenLabs audio isolation is marked discontinued on Kie.ai and is not integrated.

# Round of 2026-12-24

Read from docs.kie.ai on 2026-12-24. Same endpoints as above; plan prices stay `unknown`.

| Tool | Model id(s) | Source |
|------|-------------|--------|
| `muse_video` | `muse/video-2-0` | /market/muse/video-2-0 |
| `seedance_2_6_video` | `bytedance/seedance-2-6`, `bytedance/seedance-2-6-flash` | /market/bytedance/seedance-2-6(-flash) |
| `kling_4_5_video` | `kling-4.5-preview/{text,image,draft}-to-video` | /market/kling/v4-5-preview-* |
| `magi_video` | `magi-2/{text,image,reference}-to-video` | /market/magi-2/* |
| `ideogram_image` | `ideogram/v4-6-dev-text-to-image`, `ideogram/v4-6-dev-edit` | /market/ideogram/v4-6-dev-* |
| `seed3d_model` | `bytedance/seed3d-3-0-image-to-3d`, `bytedance/seed3d-3-0-mesh-to-texture` | /market/bytedance/seed3d-3-0-* |
| `kie_upscale_image` | `kie/image-upscale` | /market/kie/image-upscale |
| `kie_upscale_video` | `video/upscale` | /market/kie/video-upscale |
| `nsfw_moderation` | `kie/nsfw-moderation` (verdict in `resultObject`) | /market/kie/nsfw-moderation |

## Contract notes

- Muse Video 2.0: the ratio field is `ratio`; `images`, `aspect_ratio` and `watermark` are a 422. Only 720p. `@ImageN`/`@VideoN`/`@AudioN` must match the arrays. Reference videos together max 30s.
- Seedance 2.6: `edit` needs `duration: -1` while the API default is 5, so the tool sends -1. 2.6 Flash has no 4k and lower reference limits (10/5/5).
- Kling 4.5: no `duration` default; omitted means the length in the prompt, else 30s, and that is billed. Audio cannot be turned off. Drafts are valid for 14 days.
- MAGI-2: image-to-video has no `aspect_ratio`.
- Ideogram 4.6 Dev: `image_size` is a preset name or `{width, height}`; the tool exposes flat `width`/`height`.
- Seed3D: fields of the other mode are a 422; `stl` needs `texture: false`; the face count range depends on `geometry_quality`.
