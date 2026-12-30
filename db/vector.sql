CREATE EXTENSION IF NOT EXISTS vector;

CREATE TYPE doucument_source AS ENUM ('module', 'pdf', 'md');

-- Mỗi dòng là một tài liệu, bao gồm: Bài học, PDF, Markdown
CREATE TABLE documents (
    id                      uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    slug                    TEXT NOT NULL UNIQUE,
    source_type             doucument_source NOT NULL,
    title                   TEXT NOT NULL,
    module_id               SMALLINT UNIQUE REFERENCES modules(id) ON DELETE CASCADE,
    body_md                 TEXT,
    content_hash            TEXT NOT NULL,
    indexed_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK ((source_type = 'module') = (module_id IS NOT NULL)),
    CHECK ((source_type = 'md') = (body_md IS NOT NULL))
);

-- Mỗi dòng tương ứng với một đoạn văn bản trong tài liệu, kèm theo embedding vector của đoạn văn bản đó
CREATE TABLE document_chunks (
    id                      uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    document_id             uuid NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
    position                SMALLINT NOT NULL,
    heading                 TEXT NOT NULL,
    page_number             SMALLINT CHECK (page_number >= 0),
    content                 text NOT NULL CHECK (content <> ''),
    embedding               VECTOR(768) NOT NULL,
    UNIQUE (document_id, position)
);