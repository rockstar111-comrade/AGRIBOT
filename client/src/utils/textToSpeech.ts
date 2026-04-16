// //textToSpeech.ts
// type Language = "English" | "Hindi" | "Telugu";

// const languageMap: Record<Language, string> = {
//   English: "en-IN",
//   Hindi: "hi-IN",
//   Telugu: "te-IN",
// };

// export function speakText(
//   text: string,
//   language: Language = "English"
// ) {
//   if (!("speechSynthesis" in window)) {
//     console.warn("Text-to-Speech not supported");
//     return;
//   }

//   window.speechSynthesis.cancel();

//   const utterance = new SpeechSynthesisUtterance(text);
//   utterance.lang = languageMap[language];
//   utterance.rate = 0.9;
//   utterance.pitch = 1;

//   const voices = window.speechSynthesis.getVoices();
//   const matchingVoice = voices.find((v) =>
//     v.lang.startsWith(languageMap[language].split("-")[0])
//   );

//   if (matchingVoice) {
//     utterance.voice = matchingVoice;
//   }

//   window.speechSynthesis.speak(utterance);
// }



// type Language = "English" | "Hindi" | "Telugu";

// const languageMap: Record<Language, string> = {
//   English: "en-IN",
//   Hindi: "hi-IN",
//   Telugu: "te-IN",
// };

// export function speakText(text: string, language: Language) {
//   if (!("speechSynthesis" in window)) return;

//   window.speechSynthesis.cancel();

//   const utterance = new SpeechSynthesisUtterance(text);
//   utterance.lang = languageMap[language];
//   utterance.rate = 0.9;
//   utterance.pitch = 1;

//   const voices = window.speechSynthesis.getVoices();

//   // ✅ PRIORITY VOICE SELECTION
//   let selectedVoice =
//     voices.find(v => v.lang === "te-IN") ||        // Telugu India
//     voices.find(v => v.lang.startsWith("te")) ||   // Any Telugu
//     voices.find(v => v.lang.startsWith("hi")) ||   // Fallback Hindi
//     voices.find(v => v.lang.startsWith("en"));     // Final fallback

//   if (selectedVoice) {
//     utterance.voice = selectedVoice;
//   }

//   window.speechSynthesis.speak(utterance);
// }



export type Language = "English" | "Hindi" | "Telugu";

const languageMap: Record<Language, string> = {
  English: "en-IN",
  Hindi: "hi-IN",
  Telugu: "te-IN",
};

let voices: SpeechSynthesisVoice[] = [];
let voicesReady = false;

/* Load voices properly (IMPORTANT) */
function loadVoices() {
  voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) {
    voicesReady = true;
  }
}

/* Ensure voices are loaded */
if ("speechSynthesis" in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

export function speakText(text: string, language: Language) {
  if (!("speechSynthesis" in window)) return;

  // If voices not ready, retry shortly
  if (!voicesReady) {
    setTimeout(() => speakText(text, language), 300);
    return;
  }

  stopSpeech();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = languageMap[language];
  utterance.rate = 0.9;
  utterance.pitch = 1;

  /* BEST POSSIBLE VOICE SELECTION */
  const selectedVoice =
    voices.find(v => v.lang === languageMap[language]) ||
    voices.find(v => v.lang.startsWith(languageMap[language].split("-")[0])) ||
    voices.find(v => v.lang.startsWith("hi")) ||
    voices.find(v => v.lang.startsWith("en"));

  if (selectedVoice) {
    utterance.voice = selectedVoice;
  }

  window.speechSynthesis.speak(utterance);
}

export function stopSpeech() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}
