import { bytedanceSeedanceVideoTool } from "./bytedance_seedance_video.js";
import { bytedanceSeedreamImageTool } from "./bytedance_seedream_image.js";
import { elevenlabsDialogueTool } from "./elevenlabs_dialogue.js";
import { elevenlabsTtsTool } from "./elevenlabs_tts.js";
import { elevenlabsTtsV4Tool } from "./elevenlabs_tts_v4.js";
import { elevenlabsTtsfxTool } from "./elevenlabs_ttsfx.js";
import { finalizeUploadTool } from "./finalize_upload.js";
import { fluxKontextImageTool } from "./flux_kontext_image.js";
import { flux2ImageTool } from "./flux2_image.js";
import { flux3KleinImageTool } from "./flux3_klein_image.js";
import { geminiOmniTool } from "./gemini_omni.js";
import { geminiOmniFlashVideoTool } from "./gemini_omni_flash_video.js";
import { geminiTtsTool } from "./gemini_tts.js";
import { getTaskStatusTool } from "./get_task_status.js";
import { getUploadUrlTool } from "./get_upload_url.js";
import { gptImageTool } from "./gpt_image.js";
import { gptImage2AliasTool } from "./gpt_image_2.js";
import { gptImage26Tool } from "./gpt_image_2_6.js";
import { grokImagineTool } from "./grok_imagine.js";
import { grokImagineVideoTool } from "./grok_imagine_video.js";
import { hailuoVideoTool } from "./hailuo_video.js";
import { happyhorseVideoTool } from "./happyhorse_video.js";
import { happywanVideoTool } from "./happywan_video.js";
import { ideogramImageTool } from "./ideogram_image.js";
import { ideogramReframeTool } from "./ideogram_reframe.js";
import { infinitalkLipSyncTool } from "./infinitalk_lip_sync.js";
import { kieUpscaleImageTool } from "./kie_upscale_image.js";
import { kieUpscaleVideoTool } from "./kie_upscale_video.js";
import { kling45VideoTool } from "./kling_4_5_video.js";
import { kling4VideoTool } from "./kling_4_video.js";
import { klingAvatarTool } from "./kling_avatar.js";
import { klingImageTool } from "./kling_image.js";
import { klingOmniVideoTool } from "./kling_omni_video.js";
import { klingVideoTool } from "./kling_video.js";
import { listModelsTool } from "./list_models.js";
import { listTasksTool } from "./list_tasks.js";
import { longcatAvatarTool } from "./longcat_avatar.js";
import { ltxVideoTool } from "./ltx_video.js";
import { magiVideoTool } from "./magi_video.js";
import { midjourneyGenerateTool } from "./midjourney_generate.js";
import { minimaxH3ImageTool } from "./minimax_h3_image.js";
import { museVideoTool } from "./muse_video.js";
import { nanoBanana3ImageTool } from "./nano_banana_3_image.js";
import { nanoBananaImageTool } from "./nano_banana_image.js";
import { nemotronTranscribeTool } from "./nemotron_transcribe.js";
import { nsfwModerationTool } from "./nsfw_moderation.js";
import { omnihuman2VideoTool } from "./omnihuman_2_video.js";
import { omniHumanVideoTool } from "./omnihuman_video.js";
import { pixverseVideoTool } from "./pixverse_video.js";
import { prepareMediaGenerationTool } from "./prepare_media_generation.js";
import { qwenImageTool } from "./qwen_image.js";
import { recraftRemoveBackgroundTool } from "./recraft_remove_background.js";
import { runwayAlephVideoTool } from "./runway_aleph_video.js";
import { seedAudioTool } from "./seed_audio.js";
import { seed3dModelTool } from "./seed3d_model.js";
import { seedance26VideoTool } from "./seedance_2_6_video.js";
import { seedanceFlashVideoTool } from "./seedance_flash_video.js";
import { seedream55ImageTool } from "./seedream_5_5_image.js";
import { submitMediaGenerationTool } from "./submit_media_generation.js";
import { sunoGenerateMusicTool } from "./suno_generate_music.js";
import { topazUpscaleImageTool } from "./topaz_upscale_image.js";
import { topazUpscaleVideoTool } from "./topaz_upscale_video.js";
import type { ToolDef } from "./types.js";
import { uploadFileTool } from "./upload_file.js";
import { UPLOAD_WIDGET_URI, uploadWidgetTool } from "./upload_widget.js";
import { veo3GenerateVideoTool } from "./veo3_generate_video.js";
import { veo3Get1080pVideoTool } from "./veo3_get_1080p_video.js";
import { viduVideoTool } from "./vidu_video.js";
import { waitForTaskTool } from "./wait_for_task.js";
import { wanAnimateTool } from "./wan_animate.js";
import { wanImageTool } from "./wan_image.js";
import { wanVideoTool } from "./wan_video.js";
import { zImageTool } from "./z_image.js";

export * from "./types.js";

/**
 * The registry: the single source of truth for every Kie.ai tool.
 * Both the MCP server and the CLI iterate this array, so a tool added here
 * automatically appears in both surfaces.
 */
export const TOOL_REGISTRY: ToolDef[] = [
  bytedanceSeedanceVideoTool,
  bytedanceSeedreamImageTool,
  elevenlabsTtsTool,
  elevenlabsTtsfxTool,
  flux2ImageTool,
  finalizeUploadTool,
  fluxKontextImageTool,
  getTaskStatusTool,
  getUploadUrlTool,
  geminiOmniTool,
  gptImageTool,
  gptImage2AliasTool,
  klingOmniVideoTool,
  kling4VideoTool,
  pixverseVideoTool,
  viduVideoTool,
  topazUpscaleVideoTool,
  geminiTtsTool,
  elevenlabsDialogueTool,
  flux3KleinImageTool,
  nanoBanana3ImageTool,
  seedream55ImageTool,
  klingImageTool,
  gptImage26Tool,
  minimaxH3ImageTool,
  ltxVideoTool,
  longcatAvatarTool,
  omnihuman2VideoTool,
  happywanVideoTool,
  grokImagineVideoTool,
  geminiOmniFlashVideoTool,
  seedanceFlashVideoTool,
  seedAudioTool,
  elevenlabsTtsV4Tool,
  nemotronTranscribeTool,
  museVideoTool,
  seedance26VideoTool,
  kling45VideoTool,
  magiVideoTool,
  ideogramImageTool,
  seed3dModelTool,
  kieUpscaleImageTool,
  kieUpscaleVideoTool,
  nsfwModerationTool,
  grokImagineTool,
  hailuoVideoTool,
  happyhorseVideoTool,
  ideogramReframeTool,
  infinitalkLipSyncTool,
  klingAvatarTool,
  klingVideoTool,
  listModelsTool,
  listTasksTool,
  midjourneyGenerateTool,
  nanoBananaImageTool,
  omniHumanVideoTool,
  qwenImageTool,
  prepareMediaGenerationTool,
  recraftRemoveBackgroundTool,
  runwayAlephVideoTool,
  sunoGenerateMusicTool,
  submitMediaGenerationTool,
  topazUpscaleImageTool,
  uploadFileTool,
  uploadWidgetTool,
  veo3GenerateVideoTool,
  veo3Get1080pVideoTool,
  waitForTaskTool,
  wanAnimateTool,
  wanVideoTool,
  zImageTool,
  wanImageTool,
];

export function getTool(name: string): ToolDef | undefined {
  return TOOL_REGISTRY.find((t) => t.name === name);
}

export { getUploadUrlTool, UPLOAD_WIDGET_URI };
