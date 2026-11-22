"use client";

import { useState } from "react";
import { Bot, Languages, Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import HelpMessages from "@/components/shared/HelpMessages";
import {
  HELP_UI,
  findHelpTopic,
  type HelpLang,
  type HelpMessage,
} from "@/lib/helpContent";

// Floating AI help button (bottom right) that opens a step-by-step chat guide
export default function HelpWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [lang, setLang] = useState<HelpLang>("bn");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<HelpMessage[]>([
    { id: 1, from: "bot", notice: "welcome" },
  ]);

  const ui = HELP_UI[lang];

  // Switch between Bangla and English
  function toggleLang() {
    setLang((current) => (current === "bn" ? "en" : "bn"));
  }

  // Push a user line and the bot answer after it
  function addPair(userText: string, botMessage: Omit<HelpMessage, "id" | "from">) {
    setMessages((current) => [
      ...current,
      { id: current.length + 1, from: "user", text: userText },
      { id: current.length + 2, from: "bot", ...botMessage },
    ]);
  }

  // Answer a clicked topic button
  function handlePickTopic(topicId: string, label: string) {
    addPair(label, { topicId });
  }

  // Match the typed question to a topic, or fall back to a friendly message
  function handleSend() {
    const text = input.trim();
    if (!text) return;
    const topic = findHelpTopic(text);
    setInput("");
    if (topic) addPair(text, { topicId: topic.id });
    else addPair(text, { notice: "fallback" });
  }

  return (
    <>
      {/* Floating button, stacked above the WhatsApp button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={ui.open}
        className="fixed bottom-32 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-navy text-white shadow-lg transition-transform hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none sm:right-6"
      >
        <Bot className="h-6 w-6" />
      </button>

      {/* Chat panel */}
      {isOpen && (
        <div className="fixed inset-x-4 bottom-4 z-50 flex max-h-[70vh] flex-col overflow-hidden rounded-xl bg-card shadow-xl ring-1 ring-border sm:inset-x-auto sm:right-6 sm:w-96">
          {/* Header: title, language toggle, close */}
          <div className="flex items-center justify-between gap-2 bg-navy px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
                <Bot className="h-4 w-4 text-brand" />
              </span>
              <div>
                <p className="text-sm font-semibold">{ui.title}</p>
                <p className="text-xs text-white/60">{ui.subtitle}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={toggleLang}
                className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-colors hover:bg-white/10"
              >
                <Languages className="h-3.5 w-3.5" />
                {ui.langToggle}
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={ui.close}
                className="rounded-lg p-1.5 transition-colors hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Chat message list */}
          <HelpMessages
            messages={messages}
            lang={lang}
            onPickTopic={handlePickTopic}
          />

          {/* Input row */}
          <div className="flex gap-2 border-t border-border p-3">
            <Input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") handleSend();
              }}
              placeholder={ui.placeholder}
              aria-label={ui.placeholder}
            />
            <Button
              type="button"
              onClick={handleSend}
              size="icon"
              aria-label={ui.send}
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
