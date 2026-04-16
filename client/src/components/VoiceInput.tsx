// import { useEffect, useRef, useState } from "react";
// import { Mic, MicOff } from "lucide-react";

// interface VoiceInputProps {
//   onResult: (text: string) => void;
//   language?: "English" | "Hindi" | "Telugu";
// }

// const languageMap: Record<string, string> = {
//   English: "en-IN",
//   Hindi: "hi-IN",
//   Telugu: "te-IN",
// };

// export default function VoiceInput({
//   onResult,
//   language = "English",
// }: VoiceInputProps) {
//   const recognitionRef = useRef<any>(null);
//   const [listening, setListening] = useState(false);

//   useEffect(() => {
//     const SpeechRecognition =
//       (window as any).SpeechRecognition ||
//       (window as any).webkitSpeechRecognition;

//     if (!SpeechRecognition) {
//       console.warn("Speech Recognition not supported");
//       return;
//     }

//     const recognition = new SpeechRecognition();
//     recognition.lang = languageMap[language];
//     recognition.interimResults = false;
//     recognition.continuous = false;

//     recognition.onresult = (event: any) => {
//       const transcript = event.results[0][0].transcript;
//       onResult(transcript);
//       setListening(false);
//     };

//     recognition.onerror = () => {
//       setListening(false);
//     };

//     recognitionRef.current = recognition;
//   }, [language, onResult]);

//   const startListening = () => {
//     if (!recognitionRef.current) return;
//     setListening(true);
//     recognitionRef.current.start();
//   };

//   return (
//     <button
//       type="button"
//       onClick={startListening}
//       className={`flex items-center gap-2 px-3 py-2 rounded-md border ${
//         listening ? "bg-red-100" : "bg-green-100"
//       }`}
//     >
//       {listening ? (
//         <>
//           <MicOff className="w-4 h-4 text-red-600" />
//           <span>Listening...</span>
//         </>
//       ) : (
//         <>
//           <Mic className="w-4 h-4 text-green-600" />
//           <span>Speak</span>
//         </>
//       )}
//     </button>
//   );
// }



import { useEffect, useRef, useState } from "react";
import { Mic, MicOff } from "lucide-react";

interface VoiceInputProps {
  onResult: (text: string) => void;
  language?: "English" | "Hindi" | "Telugu";
}

const languageMap: Record<string, string> = {
  English: "en-IN",
  Hindi: "hi-IN",
  Telugu: "te-IN",
};

export default function VoiceInput({
  onResult,
  language = "English",
}: VoiceInputProps) {
  const recognitionRef = useRef<any>(null);
  const [listening, setListening] = useState(false);

  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.warn("Speech Recognition not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = languageMap[language];
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      onResult(transcript);
      setListening(false);
    };

    recognition.onerror = () => {
      setListening(false);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.stop();
    };
  }, [language, onResult]);

  const toggleListening = () => {
    if (!recognitionRef.current) return;

    if (listening) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    try {
      recognitionRef.current.start();
      setListening(true);
    } catch {
      // Prevents "already started" error
    }
  };

  return (
    <button
      type="button"
      onClick={toggleListening}
      className={`h-14 px-4 rounded-xl flex items-center gap-2 transition
        ${
          listening
            ? "bg-red-600 text-white"
            : "bg-emerald-400 text-black"
        }
      `}
      title={listening ? "Stop listening" : "Speak"}
    >
      {listening ? <MicOff size={18} /> : <Mic size={18} />}
      <span className="hidden sm:inline">
        {listening ? "Stop" : "Speak"}
      </span>
    </button>
  );
}
