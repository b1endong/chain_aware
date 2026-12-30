import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { Alert, Card } from "../components/ui";
import Markdown from "../components/Markdown";
import NotFound from "./NotFound";
import { getErrorMessage } from "../constants/errors";
import { useScrollToHash } from "../hooks/useScrollToHash";
import { api } from "../lib/axios";
import { getMarkdownHeadings } from "../lib/format";

/** Tách khối --- ở đầu file (title, topic, ...) khỏi nội dung */
function parseDoc(text) {
  const [, meta = "", body] = text.replaceAll("\r\n", "\n").match(/^(?:---\n([\s\S]*?)\n---\n)?([\s\S]*)$/);
  return { title: meta.match(/^title:\s*(.+)$/m)?.[1] ?? "Tài liệu", body };
}

/** Đọc một tài liệu Markdown trong content/knowledge/md, mở từ link nguồn của khung chat */
export default function DocReader() {
  const { slug } = useParams();
  const [doc, setDoc] = useState(null); // { slug, title, body } hoặc { slug, status }

  useEffect(() => {
    let active = true; // bỏ kết quả cũ nếu người dùng đã chuyển sang tài liệu khác
    api
      .get(`/knowledge/md/${encodeURIComponent(slug)}.md`)
      .then(({ data }) => active && setDoc({ slug, ...parseDoc(data) }))
      .catch((err) => active && setDoc({ slug, status: err.response?.status ?? 0 }));
    return () => {
      active = false;
    };
  }, [slug]);

  const ready = doc?.slug === slug;
  useScrollToHash(ready);

  if (!ready) return <p>Đang tải...</p>;
  if (doc.status === 404) return <NotFound />;
  if (doc.body === undefined) return <Alert tone="danger">{getErrorMessage()}</Alert>;

  const headings = getMarkdownHeadings(doc.body);

  return (
    <>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/dashboard">Tổng quan</Link>
        <ChevronRight size={14} aria-hidden="true" />
        <span>Tài liệu đọc thêm</span>
      </nav>

      <div className="page-header">
        <h1 className="page-title">{doc.title}</h1>
      </div>

      <div className="layout-aside">
        <article className="card lesson">
          <Markdown hideTitle>{doc.body}</Markdown>
        </article>

        {headings.length > 0 && (
          <aside className="sticky-aside">
            <Card title="Nội dung">
              <ol className="toc">
                {headings.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`}>{h.text}</a>
                  </li>
                ))}
              </ol>
            </Card>
          </aside>
        )}
      </div>
    </>
  );
}
