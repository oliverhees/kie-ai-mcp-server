import { ElevenlabsTtsV4Schema } from "../fork-schemas.js";
import { marketTool, pick } from "./market-tool.js";

export const elevenlabsTtsV4Tool = marketTool({
  name: "elevenlabs_tts_v4",
  description:
    "ElevenLabs Eleven v4 text-to-speech (turbo: low-latency v4 Turbo): text + voice or a multi-voice dialogue, audio tags like [laughs], 90+ languages, free audio effects (radio/phone filter, background noise, room reverb, distance, pan).",
  category: "audio",
  schema: ElevenlabsTtsV4Schema,
  apiType: "elevenlabs-tts-v4",
  build(r) {
    const model = r.turbo
      ? "elevenlabs/text-to-speech-v4-turbo"
      : "elevenlabs/text-to-speech-v4";
    const input = r.dialogue
      ? pick(r, [
          "dialogue",
          "stability",
          "similarity_boost",
          "language_code",
          "audio_effects",
        ])
      : pick(r, [
          "text",
          "voice",
          "stability",
          "similarity_boost",
          "language_code",
          "audio_effects",
        ]);
    return {
      model,
      input,
      label: r.turbo ? "ElevenLabs v4 Turbo TTS" : "ElevenLabs v4 TTS",
      parameters: { mode: r.dialogue ? "dialogue" : "text-to-speech" },
    };
  },
  hints: {
    text: "text + voice (e.g. Liam), or dialogue: [{text, voice}]",
    voice:
      "Adam, Alice, Bill, Brian, Callum, Charlie, Chris, Daniel, Eric, George, Harry, Jessica, Laura, Liam, Lily, Matilda, River, Roger, Sarah, Will",
  },
});
