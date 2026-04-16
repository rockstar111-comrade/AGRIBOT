//speak.ts
export function speakText(text: string, language: string) {
  if (!("speechSynthesis" in window)) {
    alert("Voice output not supported in this browser");
    return;
  }

  const utterance = new SpeechSynthesisUtterance(text);

  // Map language
  if (language.toLowerCase().includes("english")) {
    utterance.lang = "en-IN";
  } else if (language.toLowerCase().includes("hindi")) {
    utterance.lang = "hi-IN";
  } else if (language.toLowerCase().includes("telugu")) {
    utterance.lang = "te-IN";
  } else {
    utterance.lang = "en-IN";
  }

  utterance.rate = 0.9;   // slower for farmers
  utterance.pitch = 1;
  utterance.volume = 1;

  window.speechSynthesis.cancel(); // stop previous speech
  window.speechSynthesis.speak(utterance);
}
