import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Maximize2, Minimize2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import MyahFace from "@/components/MyahFace";
import { useSession } from "@/contexts/SessionContext";

// MYAH, the portfolio's chat. It should feel like texting a friend: soft
// bubbles, a little face, short messages. The chat is the one place on the
// site with rounded corners; colours, type and the single moss accent still
// come from the design system.

type Message = {
  role: "user" | "bot";
  content: string;
  // "12:45", set when the message is sent; older saved chats may not have it.
  time?: string;
};

const CHAT_ENDPOINT = "https://nbchatbotserver.azurewebsites.net/chat";
const STORAGE_KEY = "navya_chat_messages";

const now = () =>
  new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

const defaultMessages: Message[] = [
  { role: "bot", content: "hi! I'm MYAH :)" },
  {
    role: "bot",
    content:
      "I know Navya's work pretty well, so ask me anything: her projects, how she designs, what she's into lately.",
  },
];

// Things a visitor might want to ask first, offered under the welcome.
const SUGGESTIONS = [
  "What's Nimbus?",
  "How does Navya design?",
  "What is she working on now?",
];

const ChatWidget = () => {
  const { sessionId } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const [messages, setMessages] = useState<Message[]>(() => {
    try {
      const stored = sessionStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : defaultMessages;
    } catch {
      return defaultMessages;
    }
  });
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    // Wake the chat server early so the first reply isn't slow.
    fetch(CHAT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: ["ping"] }),
    }).catch(() => {});
  }, []);

  const send = async (text: string) => {
    if (!text.trim() || loading || !sessionId) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: text, time: now() }]);
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: text, sessionId }),
      });
      if (!res.ok) throw new Error("Failed to fetch response");

      const data = await res.json();
      const reply = data.text || "hmm, I didn't quite get that. try asking another way?";
      setMessages((prev) => [...prev, { role: "bot", content: reply, time: now() }]);
    } catch (err) {
      console.error("Chat error:", err);
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          content: "ah, I can't reach my brain right now. give it a sec and try again?",
          time: now(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const showSuggestions = messages.length === defaultMessages.length && !loading;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label="Chat with MYAH"
            className="fixed bottom-24 right-4 z-50 flex w-[90vw] flex-col overflow-hidden rounded-[28px] border border-line bg-paper-raised md:bottom-28 md:right-10"
            style={{ transformOrigin: "bottom right" }}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              width: isExpanded ? "min(90vw, 32rem)" : "min(90vw, 24rem)",
              height: isExpanded ? "min(85vh, 44rem)" : "min(75vh, 32rem)",
            }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            {/* Header: her face, her name, and whether she's here. */}
            <div className="flex items-center gap-3 px-4 pb-3 pt-4">
              <MyahFace size={40} thinking={loading} blink={!isOpen} />
              <div className="min-w-0 flex-1">
                <p className="font-display text-base font-semibold leading-tight">MYAH</p>
                {loading && (
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">typing…</p>
                )}
              </div>
              <button
                onClick={() => setIsExpanded((v) => !v)}
                aria-label={isExpanded ? "Make chat smaller" : "Make chat bigger"}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-paper-sunk text-ink-muted transition-colors hover:text-ink"
              >
                {isExpanded ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-paper-sunk text-ink-muted transition-colors hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 pb-2 pt-2" aria-live="polite">
              {messages.map((msg, i) => {
                const mine = msg.role === "user";
                const sameAsPrev = messages[i - 1]?.role === msg.role;
                return (
                  <motion.div
                    key={i}
                    className={`flex items-end gap-2 ${mine ? "justify-end" : "justify-start"} ${
                      sameAsPrev ? "mt-1" : "mt-4 first:mt-0"
                    }`}
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div
                      className={`max-w-[78%] rounded-[20px] px-4 py-2.5 text-[15px] leading-snug ${
                        mine
                          ? "rounded-br-md bg-ink text-paper"
                          : "rounded-bl-md bg-line text-ink"
                      }`}
                    >
                      <span className="whitespace-pre-wrap">{msg.content}</span>
                      {msg.time && (
                        <span
                          className={`ml-2 inline-block translate-y-[1px] font-mono text-[10px] ${
                            mine ? "text-paper opacity-60" : "text-ink-muted"
                          }`}
                        >
                          {msg.time}
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}

              {/* Typing: three soft dots. */}
              {loading && (
                <motion.div
                  className="mt-4 flex items-end gap-2"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-center gap-1 rounded-[20px] rounded-bl-md bg-line px-4 py-3.5" aria-label="MYAH is typing">
                    {[0, 1, 2].map((d) => (
                      <motion.span
                        key={d}
                        className="h-1.5 w-1.5 rounded-full bg-ink-muted"
                        animate={{ y: [0, -3, 0], opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Quick starts, until the visitor says something. */}
              {showSuggestions && (
                <div className="ml-9 mt-3 flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="rounded-full border border-line-strong px-3 py-1.5 text-[13px] text-ink-muted transition-colors hover:border-moss hover:text-ink"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Input: one soft pill with the send button tucked inside. */}
            <form
              className="p-3"
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
            >
              <div className="flex items-center gap-2 rounded-full bg-paper-sunk py-1.5 pl-4 pr-1.5 ring-1 ring-transparent transition-shadow focus-within:ring-line-strong">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Send a message"
                  aria-label="Message MYAH"
                  className="min-w-0 flex-1 bg-transparent text-[15px] placeholder:text-ink-muted focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  aria-label="Send message"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-moss text-on-moss transition-opacity disabled:opacity-30"
                >
                  <ArrowUp className="h-4 w-4" strokeWidth={2.5} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* The launcher: her face in a soft pill with the label beside it. */}
      <motion.button
        onClick={() => setIsOpen((v) => !v)}
        aria-label={isOpen ? "Close chat" : "Chat with MYAH"}
        className="fixed bottom-6 right-4 z-50 flex h-14 items-center gap-3 rounded-full border border-line bg-paper-raised py-2 pl-2 pr-5 text-ink transition-colors duration-200 hover:border-moss focus-visible:border-moss md:bottom-10 md:right-10"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.96 }}
      >
        <MyahFace size={40} thinking={loading} blink={!isOpen} />
        <span className="font-mono text-xs font-medium uppercase tracking-[0.12em]">
          {isOpen ? "Close" : "Chat with MYAH"}
        </span>
      </motion.button>
    </>
  );
};

export default ChatWidget;
