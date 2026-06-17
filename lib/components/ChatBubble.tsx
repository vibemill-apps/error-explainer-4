import { type Message } from "@/lib/data";

interface ChatBubbleProps {
  message: Message;
  onCopy: () => void;
  onRegenerate?: () => void;
}

export default function ChatBubble({
  message,
  onCopy,
  onRegenerate,
}: ChatBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[80%] px-4 py-2 rounded-2xl ${
          isUser
            ? "bg-indigo-600 text-white rounded-br-sm"
            : "bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-bl-sm"
        }`}
      >
        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
        <div className="flex justify-end gap-2 mt-1">
          <button
            onClick={onCopy}
            className="text-xs opacity-60 hover:opacity-100 transition-opacity"
            title="Copy message"
          >
            📋
          </button>
          {!isUser && onRegenerate && (
            <button
              onClick={onRegenerate}
              className="text-xs opacity-60 hover:opacity-100 transition-opacity"
              title="Regenerate"
            >
              🔄
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
