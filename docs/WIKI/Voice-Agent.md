# Real-Time Voice Assistant (`W3C Web Speech API`)

The ShopSathi Voice Assistant (`#ai-voice-panel` in `AiLauncher.js`) provides hands-free spoken interaction using browser-native speech APIs with zero paid telephony dependencies.

![Voice Assistant](../screenshots/latest/14-voice-assistant.png)

---

## Key Engineering Details
- **Speech Input**: Uses `SpeechRecognition` / `webkitSpeechRecognition` (`en-IN` with multilingual Hindi/Hinglish tolerance) displaying live transcripts inside the modal HUD.
- **Speech Synthesis (`window.speechSynthesis`)**: Streams spoken answers formatted via `formatTextForSpeech()`:
  - `ORD1001` ➔ `O R D 1 0 0 1`
  - `TKT9001` ➔ `T K T 9 0 0 1`
  - `₹2499` ➔ `2499 rupees`
- **Acoustic Mutex Lock**: Automatically pauses `SpeechRecognition` while audio output is speaking so microphone input never hears its own TTS playback.
- **Automated Verification**: Tested by `TC49`–`TC55` in `frontend/tests/test_ai_agent.js` (`55 / 55 PASSED`). *(Physical microphone hardware requires manual testing in Chromium desktop browsers.)*
