import { FormEvent, KeyboardEvent, useEffect, useMemo, useRef, useState } from "react";
import { Bot, ExternalLink, MessageCircle, RotateCcw, Send, Sparkles, X } from "lucide-react";
import { Link } from "wouter";
import pageI18n from "@/lib/page-i18n";
import {
  ChatLanguage,
  conversationalReply,
  detectChatLanguage,
  fallbackReply,
  findChatTopic,
  quickQuestions,
} from "@/lib/chatbot-knowledge";

type Message = {
  id: string;
  role: "assistant" | "user";
  text: string;
  language: ChatLanguage;
  topic?: string;
  link?: string;
  linkLabel?: string;
  suggestions?: string[];
};

const STORAGE_KEY = "gcms-assistant-history-v1";

function welcomeMessage(language: ChatLanguage): Message {
  return {
    id: "welcome",
    role: "assistant",
    language,
    text: language === "ur"
      ? "السلام علیکم! میں جی سی ایم ایس غلنئی کا ورچوئل اسسٹنٹ ہوں۔ داخلوں، پروگرامز، فیکلٹی اور کیمپس کی سہولیات کے بارے میں آپ کی رہنمائی کر سکتا ہوں۔"
      : "Welcome to GCMS Ghallanai. I’m your virtual campus assistant, ready to help with admissions, programs, faculty and campus information.",
    suggestions: quickQuestions[language],
  };
}

export default function CollegeChatbot() {
  const initialLanguage: ChatLanguage = pageI18n.resolvedLanguage === "ur" ? "ur" : "en";
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [unread, setUnread] = useState(false);
  const [messages, setMessages] = useState<Message[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [welcomeMessage(initialLanguage)];
    } catch {
      return [welcomeMessage(initialLanguage)];
    }
  });
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  const currentLanguage = useMemo<ChatLanguage>(() => {
    const last = [...messages].reverse().find((message) => message.role === "user");
    return last?.language ?? initialLanguage;
  }, [messages, initialLanguage]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-30)));
    requestAnimationFrame(() => scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" }));
  }, [messages, typing]);

  useEffect(() => {
    if (open) {
      setUnread(false);
      setTimeout(() => inputRef.current?.focus(), 180);
    }
  }, [open]);

  useEffect(() => () => timerRef.current && clearTimeout(timerRef.current), []);

  const submitMessage = (raw: string) => {
    const text = raw.trim();
    if (!text || typing) return;
    const language = detectChatLanguage(text, currentLanguage);
    const previousTopic = [...messages].reverse().find((message) => message.topic)?.topic;
    const userMessage: Message = { id: crypto.randomUUID(), role: "user", text, language };
    setMessages((items) => [...items, userMessage]);
    setInput("");
    setTyping(true);

    const topic = findChatTopic(text, previousTopic);
    const conversational = conversationalReply(text, language);
    const answerPool = topic?.answers[language];
    const answer = conversational ?? (answerPool ? answerPool[Math.floor(Math.random() * answerPool.length)] : fallbackReply(language));
    const delay = Math.min(1450, 520 + answer.length * 3);

    timerRef.current = setTimeout(() => {
      const response: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        text: answer,
        language,
        topic: topic?.id,
        suggestions: topic?.suggestions[language] ?? quickQuestions[language],
        link: topic?.link,
        linkLabel: topic?.linkLabel?.[language],
      };
      setMessages((items) => [...items, response]);
      setTyping(false);
      if (!open) setUnread(true);
    }, delay);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    submitMessage(input);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      submitMessage(input);
    }
  };

  const resetChat = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setTyping(false);
    setMessages([welcomeMessage(initialLanguage)]);
  };

  return (
    <div className="fixed bottom-4 right-4 z-[100] sm:bottom-6 sm:right-6">
      {open && (
        <section
          className="mb-3 flex h-[min(680px,calc(100vh-6.5rem))] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-[24px] border border-slate-200/80 bg-white shadow-[0_24px_80px_-18px_rgba(15,23,42,0.38)] sm:w-[400px]"
          aria-label="GCMS virtual assistant"
        >
          <header className="relative overflow-hidden bg-gradient-to-br from-[#183b8f] via-[#1f4ba8] to-[#2563c7] px-5 pb-4 pt-5 text-white">
            <div className="absolute -right-10 -top-12 h-36 w-36 rounded-full bg-white/10" />
            <div className="absolute -bottom-16 left-24 h-28 w-28 rounded-full bg-amber-300/10" />
            <div className="relative flex items-center gap-3">
              <div className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/20 bg-white/15 shadow-inner backdrop-blur">
                <Bot className="h-6 w-6" />
                <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-[3px] border-[#1f4ba8] bg-emerald-400" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <h2 className="truncate text-[17px] font-semibold tracking-tight">GCMS Assistant</h2>
                  <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                </div>
                <p className="mt-0.5 text-xs text-blue-100">Online • English & اردو</p>
              </div>
              <button onClick={resetChat} className="grid h-9 w-9 place-items-center rounded-xl text-blue-100 hover:bg-white/10 hover:text-white" aria-label="Start a new conversation" title="New conversation">
                <RotateCcw className="h-4 w-4" />
              </button>
              <button onClick={() => setOpen(false)} className="grid h-9 w-9 place-items-center rounded-xl text-blue-100 hover:bg-white/10 hover:text-white" aria-label="Close chat">
                <X className="h-5 w-5" />
              </button>
            </div>
          </header>

          <div ref={scrollRef} className="flex-1 overflow-y-auto bg-[radial-gradient(circle_at_top_right,rgba(219,234,254,0.6),transparent_38%),linear-gradient(#f8fafc,#fff)] px-4 py-5" aria-live="polite">
            <div className="space-y-5">
              {messages.map((message, index) => {
                const assistant = message.role === "assistant";
                const isLast = index === messages.length - 1;
                return (
                  <div key={message.id} className={`flex items-end gap-2 ${assistant ? "justify-start" : "justify-end"}`}>
                    {assistant && <div className="mb-1 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-blue-100 text-blue-700"><Bot className="h-4 w-4" /></div>}
                    <div className={`max-w-[84%] ${message.language === "ur" ? "urdu-content" : ""}`} dir={message.language === "ur" ? "rtl" : "ltr"}>
                      <div className={`rounded-2xl px-4 py-3 text-[13.5px] leading-6 shadow-sm ${assistant ? "rounded-bl-md border border-slate-200/80 bg-white text-slate-700" : "rounded-br-md bg-gradient-to-br from-blue-700 to-blue-600 text-white"}`}>
                        <p className="whitespace-pre-line">{message.text}</p>
                        {message.link && message.linkLabel && (
                          <Link href={message.link} onClick={() => setOpen(false)} className={`mt-3 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold no-underline ${assistant ? "bg-blue-50 text-blue-700 hover:bg-blue-100" : "bg-white/15 text-white hover:bg-white/20"}`}>
                            {message.linkLabel}<ExternalLink className="h-3 w-3" />
                          </Link>
                        )}
                      </div>
                      {assistant && isLast && message.suggestions && !typing && (
                        <div className={`mt-2 flex flex-wrap gap-1.5 ${message.language === "ur" ? "justify-end" : "justify-start"}`}>
                          {message.suggestions.map((suggestion) => (
                            <button key={suggestion} onClick={() => submitMessage(suggestion)} className="rounded-full border border-blue-200 bg-white px-3 py-1.5 text-[11.5px] font-medium text-blue-700 shadow-sm hover:border-blue-400 hover:bg-blue-50">
                              {suggestion}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
              {typing && (
                <div className="flex items-end gap-2">
                  <div className="mb-1 grid h-7 w-7 place-items-center rounded-lg bg-blue-100 text-blue-700"><Bot className="h-4 w-4" /></div>
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-3.5 shadow-sm" aria-label="Assistant is typing">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-400 [animation-delay:-0.3s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-500 [animation-delay:-0.15s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-600" />
                  </div>
                </div>
              )}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="border-t border-slate-200 bg-white p-3.5">
            <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-2 pl-3 focus-within:border-blue-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100/60">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
                maxLength={350}
                placeholder={currentLanguage === "ur" ? "اپنا سوال لکھیں…" : "Ask about GCMS…"}
                aria-label="Message"
                dir="auto"
                className="max-h-24 min-h-[38px] flex-1 resize-none border-0 bg-transparent py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:transform-none focus:shadow-none"
              />
              <button type="submit" disabled={!input.trim() || typing} className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-700 text-white shadow-md shadow-blue-200 hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:transform-none" aria-label="Send message">
                <Send className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-center text-[10px] text-slate-400">GCMS information assistant • Verify time-sensitive details with the college</p>
          </form>
        </section>
      )}

      <button
        onClick={() => setOpen((value) => !value)}
        className={`group relative ml-auto flex h-14 items-center justify-center gap-2 overflow-visible rounded-2xl bg-gradient-to-br from-blue-700 to-blue-600 px-4 text-white shadow-[0_14px_35px_-8px_rgba(29,78,216,0.65)] hover:scale-[1.03] hover:shadow-[0_18px_42px_-8px_rgba(29,78,216,0.7)] ${open ? "w-14" : "sm:w-auto"}`}
        aria-label={open ? "Close virtual assistant" : "Open GCMS virtual assistant"}
        aria-expanded={open}
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        {!open && <span className="hidden pr-1 text-sm font-semibold sm:inline">Ask GCMS</span>}
        {unread && <span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-amber-400" />}
        {!open && <span className="absolute inset-0 -z-10 animate-ping rounded-2xl bg-blue-500/25 [animation-duration:2.5s]" />}
      </button>
    </div>
  );
}
