import { Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Alert, Button } from "../ui";
import { citedSources, linkCitations, sourceHref } from "../../lib/chat";

function SourceLink({ href, ...props }) {
  // PDF do trình duyệt tự mở nên cần tab mới, các trang còn lại chuyển ngay trong ứng dụng
  return href.startsWith("/api/") ? (
    <a href={href} target="_blank" rel="noreferrer" {...props} />
  ) : (
    <Link to={href} {...props} />
  );
}

const SOURCE_PATH = /^\/(modules|docs|api\/knowledge)\//;

// Câu trả lời do AI viết nên không tin link hay ảnh trong đó: chỉ link nguồn của mình mới bấm được
const COMPONENTS = {
  a: ({ href = "", children }) =>
    SOURCE_PATH.test(href) ? (
      <SourceLink href={href} className="chat-cite" aria-label={`Nguồn ${children}`}>
        {children}
      </SourceLink>
    ) : (
      children
    ),
  img: () => null,
  h1: "h4",
  h2: "h4",
  h3: "h4",
};

function waitingText(sources) {
  return sources.length > 0 ? `Đang đọc ${sources.length} đoạn tài liệu…` : "Đang tìm trong tài liệu…";
}

/** pending: đang chờ câu trả lời này. onRetry: chỉ truyền cho tin nhắn cuối cùng */
export default function ChatMessage({ message, pending, onRetry }) {
  if (message.role === "user") return <div className="chat-question">{message.content}</div>;

  const { content, sources, error, stopped } = message;
  const cited = pending ? [] : citedSources(content, sources);

  return (
    <div className="chat-reply">
      {content && (
        <div className="prose chat-answer">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={COMPONENTS}>
            {linkCitations(content, sources)}
          </ReactMarkdown>
        </div>
      )}
      {pending && !content && <p className="chat-waiting">{waitingText(sources)}</p>}
      {stopped && <p className="chat-note">Đã dừng trả lời.</p>}
      {error && (
        <Alert
          tone="danger"
          action={
            onRetry && (
              <Button variant="secondary" size="sm" onClick={onRetry}>
                Thử lại
              </Button>
            )
          }
        >
          {error}
        </Alert>
      )}

      {cited.length > 0 && (
        <ul className="chat-sources" aria-label="Nguồn">
          {cited.map((s) => (
            <li key={s.n}>
              <SourceLink href={sourceHref(s)}>
                <span className="chat-source-n">{s.n}</span>
                <span>
                  {s.heading}
                  <small>
                    {s.title}
                    {s.page_number && ` · PDF trang ${s.page_number}`}
                  </small>
                </span>
              </SourceLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
