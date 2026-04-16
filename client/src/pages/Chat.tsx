import ReactMarkdown from "react-markdown";
import { useState, useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useChatHistory, useSendMessage } from "@/hooks/use-chat";
import {
  Send,
  Sprout,
  Tractor,
  CloudSun,
  User,
  Volume2,
  VolumeX,
  Trash2,
  ChevronDown,
} from "lucide-react";
import type { ChatMessage } from "@shared/schema";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { motion, AnimatePresence } from "framer-motion";

import VoiceInput from "@/components/VoiceInput";
import { speakText, stopSpeech } from "@/utils/textToSpeech";

type Language = "English" | "Hindi" | "Telugu";

export default function ChatPage() {
  const [input, setInput] = useState("");
  const [language, setLanguage] = useState<Language>("English");

  const { data: history = [] } = useChatHistory();
  const sendMessage = useSendMessage();
  const queryClient = useQueryClient();

  const clearHistory = () => {
    queryClient.setQueryData(["chat-history"], []);
  };

  /* 🔊 Auto speak latest assistant reply */
  useEffect(() => {
    const last = history[history.length - 1];
    if (last?.role === "assistant") {
      speakText(last.content, language);
    }
  }, [history, language]);

  /* 📌 scroll down when new messages arrive */
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isAtBottom, setIsAtBottom] = useState(true);

  const isSending = sendMessage.isPending;

  useEffect(() => {
    const el = containerRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    }
  }, [history, isSending]);

  const handleScroll = () => {
    const el = containerRef.current;
    if (!el) return;
    const bottom = el.scrollHeight - el.scrollTop - el.clientHeight < 60;
    setIsAtBottom(bottom);
  };

  const send = () => {
    if (!input.trim()) return;

    sendMessage.mutate({
      message: input,
      language:
        language === "English"
          ? "en"
          : language === "Hindi"
          ? "hi"
          : "te",
    });

    setInput("");
  };

  return (
    <div className="h-full w-full flex bg-black">
      <div className="w-full max-w-5xl h-full flex flex-col mx-auto">

        {/* HEADER */}
        <div className="shrink-0 bg-black px-6 py-4 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-3 text-white font-bold text-lg">
            <Sprout className="text-emerald-400" />
            <span
              className="
                text-xl font-extrabold
                bg-gradient-to-r from-emerald-400 via-green-400 to-lime-400
                bg-clip-text text-transparent
                drop-shadow-[0_0_10px_rgba(52,211,153,0.55)]
              "
            >
              AgriBot Assistant
            </span>
          </div>

          <div className="flex flex-wrap gap-4 text-xs text-slate-300 items-center mt-2 md:mt-0">
            <div className="hidden md:flex items-center gap-1">
              <CloudSun size={16} /> 24°C
            </div>
            <div className="hidden md:flex items-center gap-1">
              <Tractor size={16} /> Active
            </div>

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="bg-slate-800 border border-emerald-400 text-white rounded-lg px-2 py-1"
            >
              <option value="English">English</option>
              <option value="Hindi">हिंदी</option>
              <option value="Telugu">తెలుగు</option>
            </select>
            <button
              onClick={clearHistory}
              title="Clear conversation"
              className="p-1 text-red-400 hover:bg-red-500/20 rounded"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>

        {/* CHAT — BOTTOM ANCHORED */}
        <div
          ref={containerRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto px-6 py-6 bg-black relative"
        >
          <div className="max-w-3xl mx-auto flex flex-col-reverse gap-6">

            <AnimatePresence initial={false}>
              {history.map((m: ChatMessage) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`relative flex items-start gap-4 ${
                    m.role === "user" ? "flex-row-reverse" : ""
                  }`}
                >
                  <Avatar className="w-9 h-9 shrink-0">
                    <AvatarFallback
                      className={
                        m.role === "user"
                          ? "bg-emerald-400 text-black"
                          // : "bg-slate-700 text-emerald-400"
                          :"bg-black border border-emerald-500/40 hover:bg-emerald-900/20 text-emerald-400"
                      }
                    >
                      {m.role === "user" ? <User /> : <Sprout />}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex flex-col gap-1 max-w-full">
                    <div
                      className={`relative px-5 py-4 rounded-2xl text-sm
                        w-auto min-w-[120px] max-w-[80%] sm:max-w-[75%]
                        break-words whitespace-pre-wrap text-left shadow-md border
                        ${
                          m.role === "user"
                            ? "bg-emerald-400 text-black rounded-tr-none ml-auto border-emerald-400"
                            // : "bg-black text-slate-200 rounded-tl-none border-emerald-400"
                            :"bg-black border border-emerald-500/40 hover:bg-emerald-900/20 text-emerald-400"
                        }
                      `}
                    >
                      {/* arrow */}
                      <div
                        className={`absolute top-1/2 transform -translate-y-1/2 ${
                          m.role === "user"
                            ? "right-full mr-[-2px]"
                            : "left-full ml-[-2px]"
                        }`}
                      >
                        <div
                          className={`w-0 h-0 border-y-8 border-y-transparent ${
                            m.role === "user"
                              ? "border-r-8 border-r-emerald-400"
                              : "border-l-8 border-l-black"
                          }`}
                        />
                      </div>

                      <div className="prose prose-invert max-w-none leading-relaxed">
                        <ReactMarkdown>{m.content}</ReactMarkdown>
                      </div>
                    </div>

                    <span className="text-[10px] text-slate-500 mt-0.5">
                      {m.timestamp && new Date(m.timestamp).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>

                    {m.role === "assistant" && (
                      <div className="flex gap-4 text-xs text-slate-400">
                        <button
                          onClick={() => speakText(m.content, language)}
                          className="flex items-center gap-1 hover:text-white"
                        >
                          <Volume2 size={14} /> Replay
                        </button>
                        <button
                          onClick={stopSpeech}
                          className="flex items-center gap-1 hover:text-red-400"
                        >
                          <VolumeX size={14} /> Stop
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}

              {isSending && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-start gap-4"
                >
                  <Avatar className="w-9 h-9 shrink-0">
                    <AvatarFallback className="bg-slate-700 text-emerald-400">
                      <Sprout />
                    </AvatarFallback>
                  </Avatar>
                  <div className="relative px-5 py-4 rounded-2xl bg-black text-slate-200 text-sm max-w-[60%] border border-emerald-400">
                    <div className="animate-pulse">
                      <span className="inline-block w-4 h-1 mr-1 bg-slate-600 rounded" />
                      <span className="inline-block w-3 h-1 mr-1 bg-slate-600 rounded" />
                      <span className="inline-block w-5 h-1 bg-slate-600 rounded" />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {!isAtBottom && (
            <button
              onClick={() => {
                const el = containerRef.current;
                if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
              }}
              className="absolute right-4 bottom-20 p-2 bg-emerald-400 text-black rounded-full shadow-lg hover:bg-emerald-300"
            >
              <ChevronDown size={20} />
            </button>
          )}

        </div>

        {/* INPUT — FIXED BOTTOM */}
        <div className="shrink-0 border-t border-emerald-400 bg-black px-6 py-4 sticky bottom-0">
          <div className="max-w-3xl mx-auto flex flex-col sm:flex-row gap-3 items-center">
            <VoiceInput
              language={language}
              onResult={(text) => setInput(text)}
            />

            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
              placeholder="Ask about crops, fertilizer, disease…"
              className="flex-1 h-12 bg-black text-white border-emerald-400"
            />

            <Button
              onClick={send}
              // className="h-12 w-full sm:w-auto px-6 bg-emerald-400 text-black hover:bg-emerald-300"
              className="bg-black border border-emerald-500/40 hover:bg-emerald-900/20 text-emerald-400"
            >
              <Send size={18} />
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}
