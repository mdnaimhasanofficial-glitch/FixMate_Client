"use client";

import { useEffect, useRef } from "react";
import { Bot } from "lucide-react";
import {
  HELP_NOTICES,
  HELP_TOPICS,
  type HelpLang,
  type HelpMessage,
} from "@/lib/helpContent";

// Scroll the chat to the newest message
function ScrollToEnd({ messages }: { messages: HelpMessage[] }) {
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);
  return <div ref={endRef} />;
}

// One bot reply: either the steps of a topic or a fixed notice
function BotReply({ message, lang }: { message: HelpMessage; lang: HelpLang }) {
  const topic = HELP_TOPICS.find((item) => item.id === message.topicId);

  if (!topic) {
    const notice = HELP_NOTICES[message.notice || "welcome"][lang];
    return <p className="text-sm leading-relaxed text-foreground">{notice}</p>;
  }

  return (
    <div>
      <p className="text-sm font-semibold text-foreground">
        {topic.label[lang]}
      </p>
      <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-sm leading-relaxed text-muted-foreground">
        {topic.steps[lang].map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </div>
  );
}

// Chat message list: user lines on the right, bot replies on the left
export default function HelpMessages({
  messages,
  lang,
  onPickTopic,
}: {
  messages: HelpMessage[];
  lang: HelpLang;
  onPickTopic: (topicId: string, label: string) => void;
}) {
  return (
    <div className="flex-1 space-y-3 overflow-y-auto p-4">
      {messages.map((message) =>
        message.from === "user" ? (
          <div key={message.id} className="flex justify-end">
            <p className="max-w-[85%] rounded-xl rounded-br-sm bg-brand px-3 py-2 text-sm text-white">
              {message.text}
            </p>
          </div>
        ) : (
          <div key={message.id} className="flex gap-2">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
              <Bot className="h-4 w-4" />
            </span>
            <div className="max-w-[85%] rounded-xl rounded-tl-sm bg-muted px-3 py-2 text-foreground">
              <BotReply message={message} lang={lang} />
              {/* The welcome message offers the topic buttons */}
              {message.notice === "welcome" && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {HELP_TOPICS.map((topic) => (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => onPickTopic(topic.id, topic.label[lang])}
                      className="rounded-full bg-card px-3 py-1 text-xs font-medium text-brand ring-1 ring-border transition-colors hover:bg-brand hover:text-white"
                    >
                      {topic.label[lang]}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ),
      )}
      <ScrollToEnd messages={messages} />
    </div>
  );
}
