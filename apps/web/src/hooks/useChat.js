import { useEffect, useRef, useState } from "react";
import { getErrorMessage } from "../constants/errors";
import { streamChat } from "../lib/chat";

const MAX_HISTORY = 6; // khớp với chatSchema trong apps/api/src/controllers/chat.js

/**
 * Giữ cuộc trò chuyện trong bộ nhớ trình duyệt (tải lại trang là mất).
 * Tin nhắn: { role: "user" | "assistant", content, sources?, error?, stopped? }
 */
export function useChat() {
  const [messages, setMessages] = useState([]);
  const [streaming, setStreaming] = useState(false);
  const abortRef = useRef(null);

  // Rời khỏi ứng dụng (vd. đăng xuất) thì dừng câu trả lời đang chạy
  useEffect(() => () => abortRef.current?.abort(), []);

  function updateAnswer(change) {
    setMessages((old) => {
      const answer = old[old.length - 1];
      return [...old.slice(0, -1), { ...answer, ...change(answer) }];
    });
  }

  // previous: các tin nhắn đứng trước câu hỏi này
  async function send(question, previous = messages) {
    // Bỏ câu trả lời bị lỗi, và cả câu hỏi đứng ngay trước nó
    const history = previous
      .filter((m, i) => m.content && !m.error && !previous[i + 1]?.error)
      .slice(-MAX_HISTORY)
      .map(({ role, content }) => ({ role, content }));

    const abort = new AbortController();
    abortRef.current = abort;
    setMessages([
      ...previous,
      { role: "user", content: question },
      { role: "assistant", content: "", sources: [] },
    ]);
    setStreaming(true);

    try {
      await streamChat({
        question,
        history,
        signal: abort.signal,
        onEvent(event) {
          if (event.type === "sources") updateAnswer(() => ({ sources: event.sources }));
          if (event.type === "text") updateAnswer((answer) => ({ content: answer.content + event.t }));
        },
      });
    } catch (err) {
      updateAnswer(() =>
        abort.signal.aborted ? { stopped: true } : { error: getErrorMessage(err.code ?? "ai_unavailable") },
      );
    } finally {
      setStreaming(false);
    }
  }

  return {
    messages,
    streaming,
    send,
    // Hỏi lại câu cuối, thay cho lượt vừa bị lỗi
    retry: () => send(messages[messages.length - 2].content, messages.slice(0, -2)),
    stop: () => abortRef.current?.abort(),
    clear: () => setMessages([]),
  };
}
