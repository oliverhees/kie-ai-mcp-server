import { NemotronTranscribeSchema } from "../fork-schemas.js";
import { marketTool, pick } from "./market-tool.js";

export const nemotronTranscribeTool = marketTool({
  name: "nemotron_transcribe",
  description:
    "NVIDIA Nemotron 3.5 Transcribe: speech-to-text for audio or video URLs (up to 60 min), optional word timestamps with speaker labels, or translation (target_language). The text is in the task result (resultObject.text).",
  category: "audio",
  schema: NemotronTranscribeSchema,
  apiType: "nemotron-transcribe",
  build(r) {
    return {
      model: "nvidia/nemotron-3-5-transcribe",
      input: pick(r, ["audio_url", "timestamps", "target_language"]),
      label: "Nemotron 3.5 transcription",
      parameters: { mode: r.target_language ? "translate" : "transcribe" },
    };
  },
  hints: {
    audio_url: "Required: public audio/video URL, max 60 min / 200MB",
    timestamps: "Not combinable with target_language",
  },
});
