import { useEffect, useRef, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { AVATAR_JUDE } from '../data/siteData';
import {
  ASSISTANT_GREETING,
  getAssistantReply,
  STARTER_QUESTIONS,
} from '../utils/assistant';

interface ChatMessage {
  id: number;
  role: 'user' | 'assistant';
  text: string;
}

export function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const listRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const fabRef = useRef<HTMLButtonElement | null>(null);
  const nextId = useRef(1);

  const openChat = () => {
    setOpen(true);
    setMessages((prev) =>
      prev.length > 0
        ? prev
        : [{ id: nextId.current++, role: 'assistant', text: ASSISTANT_GREETING }]
    );
  };

  const closeChat = () => {
    setOpen(false);
    window.setTimeout(() => fabRef.current?.focus(), 0);
  };

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendMessage = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) {
      return;
    }
    const userMsg: ChatMessage = {
      id: nextId.current++,
      role: 'user',
      text: trimmed,
    };
    const replyMsg: ChatMessage = {
      id: nextId.current++,
      role: 'assistant',
      text: getAssistantReply(trimmed),
    };
    setInput('');
    setMessages((prev) => [...prev, userMsg, replyMsg]);
  };

  return (
    <>
      {!open && (
        <button
          ref={fabRef}
          type="button"
          onClick={openChat}
          aria-label="Ouvrir mon assistant"
          className="jc-chat-fab fixed right-4 bottom-4 z-40 w-16 h-16 rounded-full bg-[#0b111e] hover:bg-[#0f5ecc] text-white grid place-items-center shadow-[0_12px_30px_rgba(11,17,30,0.4)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0099ff] focus-visible:outline-offset-2"
        >
          <MessageCircle className="w-7 h-7" aria-hidden="true" />
          <span className="jc-chat-tooltip absolute right-[74px] top-1/2 -translate-y-1/2 bg-[#0f5ecc] text-white font-bold text-[13px] whitespace-nowrap px-3.5 py-1.5 rounded-full pointer-events-none shadow-lg">
            Mon assistant
          </span>
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-label="Assistant de Jude Christ"
          className="fixed right-3 bottom-3 z-45 w-[min(380px,calc(100vw-24px))] h-[min(560px,calc(100dvh-24px))] bg-white border border-[#e4e6f1] rounded-[20px] grid grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden shadow-[0_24px_60px_rgba(11,17,30,0.28)]"
        >
          <div className="flex items-center gap-2.5 px-4 py-3 jc-cobalt-bg text-white">
            <img
              src={AVATAR_JUDE}
              alt="Jude Christ"
              width={44}
              height={44}
              className="w-11 h-11 rounded-full object-cover border-2 border-white/90 shrink-0"
            />
            <div className="flex-1 min-w-0 leading-tight">
              <strong className="block text-[15px] font-bold truncate">
                Assistant de Jude Christ
              </strong>
              <span className="block text-[12px] font-medium text-white/90">
                Fondateur
              </span>
            </div>
            <button
              type="button"
              onClick={closeChat}
              aria-label="Fermer"
              className="w-10 h-10 inline-flex items-center justify-center rounded-full hover:bg-white/20 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            ref={listRef}
            className="overflow-y-auto p-3.5 flex flex-col gap-2.5 bg-white"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-[88%] px-3.5 py-2.5 rounded-2xl text-[14.5px] leading-snug whitespace-pre-wrap break-words ${
                  msg.role === 'user'
                    ? 'self-end jc-cobalt-bg text-white font-medium'
                    : 'self-start bg-[#f5f6f3] text-[#151814] border border-[#e4e6f1]'
                }`}
              >
                {msg.text}
              </div>
            ))}

            {messages.length === 1 && (
              <div className="flex flex-wrap gap-2 mt-1">
                {STARTER_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="text-left text-[12.5px] font-semibold px-3 py-1.5 rounded-full border border-[#e4e6f1] bg-[#f5f6f3] text-[#0f5ecc] hover:bg-[#e4e6f1] transition-colors cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            autoComplete="off"
            className="flex gap-2 p-2.5 border-t border-[#e4e6f1] bg-[#f5f6f3]"
          >
            <input
              ref={inputRef}
              type="text"
              maxLength={400}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Écris ta question…"
              aria-label="Ta question"
              className="flex-1 min-w-0 bg-white text-[#151814] placeholder:text-[#888888] border border-[#cccccc] rounded-xl px-3 py-2.5 text-[14.5px] focus-visible:outline-2 focus-visible:outline-[#0099ff]"
            />
            <button
              type="submit"
              className="jc-cobalt-bg hover:opacity-95 text-white font-bold text-[14px] rounded-xl px-4 cursor-pointer transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#151814]"
            >
              Envoyer
            </button>
          </form>
        </div>
      )}
    </>
  );
}
