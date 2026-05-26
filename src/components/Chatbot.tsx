"use client";

import { useState, useEffect, useRef } from "react";
import {
  MessageCircle,
  X,
  Send,
  ChevronDown,
  Bot,
  Sparkles,
} from "lucide-react";
import { COMPANY, CHATBOT_SUGGESTIONS, CHATBOT_RESPONSES } from "@/lib/data";

interface Message {
  role: "bot" | "user";
  text: string;
}

function getBotResponse(input: string): string {
  const lower = input.toLowerCase().trim();
  for (const [key, response] of Object.entries(CHATBOT_RESPONSES)) {
    if (lower.includes(key)) return response;
  }
  if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) {
    return `Hello! Welcome to ${COMPANY.name}. How can I help you today? You can ask me about our services, pricing, service areas, or anything else!`;
  }
  if (lower.includes("thank")) {
    return "You're welcome! If you have any other questions, feel free to ask. Or give us a call at (832) 494-1234 for a free quote!";
  }
  return `Thank you for your question! For the most accurate information, please call us at (832) 494-1234 or visit our Contact page. You can also try asking about pricing, service areas, our process, or warranty!`;
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      text: `👋 Hi! Welcome to ${COMPANY.shortName}. I'm here to help! Ask me about our services, pricing, or schedule a free estimate.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [open]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (text?: string) => {
    const message = text || input.trim();
    if (!message) return;

    setMessages((prev) => [...prev, { role: "user", text: message }]);
    setInput("");
    setShowSuggestions(false);

    // Simulate bot response
    setTimeout(() => {
      const response = getBotResponse(message);
      setMessages((prev) => [...prev, { role: "bot", text: response }]);
    }, 600);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Chat button */}
      <button
        onClick={() => setOpen(!open)}
        className={`fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40 w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 ${
          open
            ? "bg-slate-800 rotate-90 scale-90"
            : "bg-gradient-to-br from-amber-500 to-amber-700 hover:shadow-2xl hover:scale-110 animate-pulse-glow"
        }`}
        aria-label={open ? "Close chat" : "Open chat"}
      >
        {open ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <MessageCircle className="w-6 h-6 text-white" />
        )}
      </button>

      {/* Chat window */}
      <div
        className={`fixed bottom-20 right-4 md:bottom-24 md:right-6 z-40 w-[calc(100%-2rem)] max-w-sm bg-card border border-border rounded-2xl shadow-2xl transition-all duration-300 origin-bottom-right ${
          open
            ? "opacity-100 scale-100 pointer-events-auto"
            : "opacity-0 scale-95 pointer-events-none"
        }`}
      >
        {/* Chat header */}
        <div className="flex items-center justify-between p-4 border-b border-border bg-gradient-to-r from-amber-600 to-amber-700 rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Pro Concrete AI</p>
              <p className="text-xs text-amber-100">Online • Usually replies instantly</p>
            </div>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Chat messages */}
        <div className="p-4 h-80 overflow-y-auto space-y-3 bg-surface/50">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-slideInRight`}
            >
              <div
                className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-accent text-white rounded-tr-md"
                    : "bg-card border border-border rounded-tl-md text-foreground"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />

          {/* Suggested questions */}
          {showSuggestions && messages.length <= 1 && (
            <div className="pt-2">
              <p className="text-xs text-muted mb-2 flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Suggested questions
              </p>
              <div className="flex flex-wrap gap-2">
                {CHATBOT_SUGGESTIONS.slice(0, 4).map((q, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(q)}
                    className="text-xs px-3 py-1.5 rounded-full border border-border text-muted hover:border-accent hover:text-accent hover:bg-accent/5 transition-all"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Chat input */}
        <div className="p-3 border-t border-border">
          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your question..."
              className="flex-1 px-4 py-2.5 bg-surface border border-border rounded-xl text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-accent transition-colors"
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim()}
              className="w-10 h-10 flex items-center justify-center bg-accent text-white rounded-xl hover:bg-accent-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          <p className="text-[10px] text-muted text-center mt-2">
            Get your free quote:{" "}
            <a href="tel:+18324941234" className="text-accent font-medium">
              (832) 494-1234
            </a>
          </p>
        </div>
      </div>
    </>
  );
}
