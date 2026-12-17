"use client";

import { useEffect, useRef, useState } from "react";
import { Mic, Send, Sparkles, User } from "lucide-react";
import { cn } from "@/lib/utils";

type ChatMessage = {
  id: number;
  role: "ai" | "user";
  text: string;
  tags?: string[];
  variant?: "default" | "analyzing";
};

const initialMessages: ChatMessage[] = [
  {
    id: 1,
    role: "ai",
    text: "Walk me through a challenging technical problem you solved recently. What was the situation, and how did you approach the resolution?",
    tags: ["BEHAVIORAL", "PROBLEM SOLVING"],
  },
  {
    id: 2,
    role: "user",
    text: "In my last project, we faced a significant performance bottleneck during large-scale data migration. I analyzed our query execution plans and identified that missing indices on our staging tables were causing sequential scans. I implemented composite indexes and batched the migration in 5k record increments, which reduced processing time from 4 hours to just 22 minutes.",
  },
  {
    id: 3,
    role: "ai",
    variant: "analyzing",
    text: "Analyzing your response... Great technical depth. I'm looking for more about the 'team' impact next.",
  },
];

const followUps = [
  "Good signal. Now quantify the team impact — how many people depended on that migration, and what changed for them once it shipped?",
  "That reads well. I'd like one concrete metric for the Result step of your STAR answer. What number can you attach to the outcome?",
  "Clear structure so far. Try again with the STAR format and keep it to 90 seconds — end on the measurable result.",
];

export function InterviewChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [value, setValue] = useState("");
  const [pending, setPending] = useState(false);
  const idRef = useRef(initialMessages.length);
  const endRef = useRef<HTMLDivElement>(null);
  const pendingRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, pending]);

  useEffect(() => () => {
    if (pendingRef.current) clearTimeout(pendingRef.current);
  }, []);

  function send() {
    const text = value.trim();
    if (!text || pending) return;

    idRef.current += 1;
    const userMessage: ChatMessage = { id: idRef.current, role: "user", text };
    setMessages((prev) => [...prev, userMessage]);
    setValue("");
    setPending(true);

    pendingRef.current = setTimeout(() => {
      idRef.current += 1;
      const reply = followUps[(idRef.current + text.length) % followUps.length];
      setMessages((prev) => [
        ...prev,
        { id: idRef.current, role: "ai", variant: "analyzing", text: `Analyzing your response... ${reply}` },
      ]);
      setPending(false);
    }, 1400);
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex-1 space-y-6 overflow-y-auto pb-6">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {pending ? (
          <div className="flex items-start gap-3">
            <AiAvatar />
            <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm bg-white px-5 py-4 shadow-card">
              <span className="h-2 w-2 animate-blink rounded-full bg-teal" />
              <span className="h-2 w-2 animate-blink rounded-full bg-teal [animation-delay:0.2s]" />
              <span className="h-2 w-2 animate-blink rounded-full bg-teal [animation-delay:0.4s]" />
            </div>
          </div>
        ) : null}

        <div ref={endRef} />
      </div>

      <div className="rounded-2xl border border-ink/10 bg-white p-3 shadow-card">
        <div className="flex items-center gap-3">
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            placeholder="Type your answer or voice..."
            aria-label="Your answer"
            className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-ink placeholder:text-muted focus:outline-none"
          />
          <button
            type="button"
            aria-label="Record voice answer"
            className="grid h-9 w-9 place-items-center rounded-full text-ink/60 transition hover:bg-tile hover:text-ink"
          >
            <Mic className="h-[18px] w-[18px]" strokeWidth={1.9} />
          </button>
          <button
            type="button"
            onClick={send}
            disabled={!value.trim() || pending}
            className="inline-flex items-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-deep disabled:opacity-50"
          >
            Send
            <Send className="h-3.5 w-3.5" strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </div>
  );
}

function AiAvatar() {
  return (
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-navy text-white">
      <Sparkles className="h-[18px] w-[18px]" strokeWidth={2} />
    </span>
  );
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <div className="flex animate-fade-up items-start justify-end gap-3">
        <div className="max-w-2xl rounded-2xl rounded-tr-sm bg-bubble px-5 py-4 text-sm leading-relaxed text-ink shadow-card">
          {message.text}
        </div>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-teal text-white">
          <User className="h-[18px] w-[18px]" strokeWidth={2} />
        </span>
      </div>
    );
  }

  if (message.variant === "analyzing") {
    return (
      <div className="flex animate-fade-up items-start gap-3">
        <AiAvatar />
        <div className="max-w-2xl rounded-2xl rounded-tl-sm border-l-4 border-teal bg-tile px-5 py-4 text-sm leading-relaxed text-ink/80">
          {message.text}
        </div>
      </div>
    );
  }

  return (
    <div className="flex animate-fade-up items-start gap-3">
      <AiAvatar />
      <div className="max-w-2xl rounded-2xl rounded-tl-sm border border-ink/10 bg-white px-5 py-4 shadow-card">
        <p className="text-sm leading-relaxed text-ink">{message.text}</p>
        {message.tags ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {message.tags.map((tag) => (
              <span
                key={tag}
                className={cn(
                  "rounded-md bg-tile px-2 py-1 text-[10px] font-semibold tracking-[0.12em] text-ink/60",
                )}
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
