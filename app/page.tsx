"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import ChatBubble from "@/lib/components/ChatBubble";
import TypingIndicator from "@/lib/components/TypingIndicator";
import { INITIAL_MESSAGES, SUGGESTED_PROMPTS, SYSTEM_PROMPT, type Message } from "@/lib/data";

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [aiReady, setAiReady] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  // Load Puter.js
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://js.puter.com/v2/";
    script.onload = () => setAiReady(true);
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  // Auto-scroll to bottom
  const scrollToBottom = useCallback(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  const handleSend = useCallback(
    async (text: string) => {
      if (!text.trim() || isTyping) return;
      const userMsg: Message = { role: "user", content: text.trim() };
      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setIsTyping(true);

      try {
        const reply = await (window as any).puter.ai.chat(
          [
            { role: "system", content: SYSTEM_PROMPT },
            ...messages.map((m) => ({ role: m.role, content: m.content })),
            { role: "user", content: text.trim() },
          ],
          { model: "gpt-3.5-turbo" }
        );
        const assistantMsg: Message = {
          role: "assistant",
          content: reply?.message?.content ?? "Sorry, I didn't get that. Could you rephrase?",
        };
        setMessages((prev) => [...prev, assistantMsg]);
      } catch {
        const fallback: Message = {
          role: "assistant",
          content: "Sorry, something went wrong. Try again.",
        };
        setMessages((prev) => [...prev, fallback]);
      } finally {
        setIsTyping(false);
      }
    },
    [messages, isTyping]
  );

  const handleRegenerate = useCallback(async () => {
    // Remove last assistant message and resend the previous user message
    setMessages((prev) => {
      if (prev.length < 2) return prev;
      const last = prev[prev.length - 1];
      if (last.role !== "assistant") return prev;
      const secondLast = prev[prev.length - 2];
      if (secondLast.role !== "user") return prev;
      const newMessages = prev.slice(0, -1);
      // Re-send the user message
      setTimeout(() => handleSend(secondLast.content), 0);
      return newMessages;
    });
  }, [handleSend]);

  const handleClear = () => {
    setMessages(INITIAL_MESSAGES);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend(input);
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-3xl mx-auto bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="flex items-center gap-3 p-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
        <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-lg">
          🐛
        </div>
        <div className="flex-1">
          <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Bug Whisperer
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Your conversational debugging partner — explains errors in plain English
          </p>
        </div>
        <button
          onClick={handleClear}
          className="text-sm text-gray-500 hover:text-red-500 transition-colors px-3 py-1 rounded border border-gray-300 dark:border-gray-600"
        >
          Clear chat
        </button>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, i) => (
          <ChatBubble
            key={i}
            message={msg}
            onCopy={() => navigator.clipboard.writeText(msg.content)}
            onRegenerate={
              i === messages.length - 1 && msg.role === "assistant"
                ? handleRegenerate
                : undefined
            }
          />
        ))}
        {isTyping && <TypingIndicator />}
        <div ref={endRef} />
      </div>

      {/* Suggested prompts */}
      <div className="px-4 py-2 flex flex-wrap gap-2 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
        {SUGGESTED_PROMPTS.map((prompt, i) => (
          <button
            key={i}
            onClick={() => handleSend(prompt)}
            disabled={isTyping}
            className="text-xs px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors disabled:opacity-50"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input bar */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Paste an error message or ask a question..."
            disabled={isTyping || !aiReady}
            className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50"
          />
          <button
            onClick={() => handleSend(input)}
            disabled={!input.trim() || isTyping || !aiReady}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
// recheck this
