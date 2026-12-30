import { useEffect, useRef, useState } from "react";
import { matchPath, useLocation } from "react-router-dom";
import { ArrowUp, MessageCircleQuestionMark, Square, Trash2, X } from "lucide-react";
import { Alert, Button } from "../ui";
import ChatMessage from "./ChatMessage";
import { getErrorMessage } from "../../constants/errors";
import { useChat } from "../../hooks/useChat";
import { hasSecret } from "../../lib/secrets";

const SUGGESTIONS = [
  "Lưu seed phrase ở đâu an toàn?",
  "Permit2 là gì?",
  "Lỡ ký giao dịch lạ thì phải làm gì đầu tiên?",
];

/** Nút nổi và khung chat hỏi đáp về tài liệu. Đặt trong AppLayout để giữ hội thoại khi chuyển trang. */
export default function ChatWidget() {
  const { pathname } = useLocation();
  const { messages, streaming, send, retry, stop, clear } = useChat();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [warning, setWarning] = useState("");
  const inputRef = useRef(null);
  const launcherRef = useRef(null);
  const listRef = useRef(null);
  const followRef = useRef(true); // tự cuộn theo chữ mới, trừ khi người dùng đang kéo lên đọc lại

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const list = listRef.current;
    if (list && followRef.current) list.scrollTop = list.scrollHeight;
  }, [messages, streaming, open]);

  // Không hỗ trợ trong lúc làm bài kiểm tra
  if (matchPath("/modules/:moduleId/quiz", pathname)) return null;

  function close() {
    setOpen(false);
    requestAnimationFrame(() => launcherRef.current?.focus());
  }

  function ask(text) {
    const question = text.trim();
    if (!question || streaming) return;
    if (hasSecret(question)) {
      setWarning(getErrorMessage("sensitive_content"));
      return;
    }
    setWarning("");
    setInput("");
    followRef.current = true;
    send(question);
  }

  function handleKeyDown(e) {
    // isComposing: đang gõ dở một chữ có dấu, Enter lúc này là để chốt chữ
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      ask(input);
    }
  }

  function handleListClick(e) {
    // Trên điện thoại khung chat che hết màn hình, nên bấm nguồn thì đóng lại để thấy trang vừa mở
    if (e.target.closest("a") && window.matchMedia("(max-width: 640px)").matches) setOpen(false);
  }

  function handleScroll(e) {
    const { scrollHeight, scrollTop, clientHeight } = e.currentTarget;
    followRef.current = scrollHeight - scrollTop - clientHeight < 40;
  }

  if (!open) {
    return (
      <button ref={launcherRef} type="button" className="chat-launcher" onClick={() => setOpen(true)}>
        <MessageCircleQuestionMark size={20} aria-hidden="true" />
        Hỏi trợ lý
      </button>
    );
  }

  return (
    <section
      className="chat-panel"
      role="dialog"
      aria-label="Trợ lý học tập"
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <header className="chat-head">
        <div className="grow">
          <h2>Trợ lý học tập</h2>
          <p>Dựa trên tài liệu ChainAware, có thể sai</p>
        </div>
        {messages.length > 0 && (
          <button
            type="button"
            className="icon-btn"
            aria-label="Xoá cuộc trò chuyện"
            title="Xoá cuộc trò chuyện"
            disabled={streaming}
            onClick={clear}
          >
            <Trash2 size={17} />
          </button>
        )}
        <button type="button" className="icon-btn" aria-label="Đóng" title="Đóng" onClick={close}>
          <X size={19} />
        </button>
      </header>

      <div
        ref={listRef}
        className="chat-list"
        role="log"
        aria-busy={streaming}
        onScroll={handleScroll}
        onClick={handleListClick}
      >
        {messages.length === 0 && (
          <div className="chat-empty">
            <p>Hỏi bất cứ điều gì về bảo mật ví, lừa đảo hay chữ ký giao dịch.</p>
            {SUGGESTIONS.map((text) => (
              <button key={text} type="button" onClick={() => ask(text)}>
                {text}
              </button>
            ))}
          </div>
        )}
        {messages.map((message, i) => {
          const isLast = i === messages.length - 1;
          return (
            <ChatMessage
              key={i}
              message={message}
              pending={isLast && streaming}
              onRetry={isLast ? retry : undefined}
            />
          );
        })}
      </div>

      <form
        className="chat-form"
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
      >
        {warning && <Alert tone="danger">{warning}</Alert>}
        <div className="chat-input">
          <textarea
            ref={inputRef}
            className="input"
            rows={1}
            maxLength={1000}
            placeholder="Nhập câu hỏi"
            aria-label="Câu hỏi"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setWarning("");
            }}
            onKeyDown={handleKeyDown}
          />
          {streaming ? (
            <Button variant="secondary" iconOnly icon={Square} aria-label="Dừng trả lời" onClick={stop} />
          ) : (
            <Button type="submit" iconOnly icon={ArrowUp} aria-label="Gửi" disabled={!input.trim()} />
          )}
        </div>
        <p className="chat-privacy">
          Nội dung chat được gửi tới Google và có thể được người khác đọc. Không nhập thông tin cá nhân hay seed
          phrase.
        </p>
      </form>
    </section>
  );
}
