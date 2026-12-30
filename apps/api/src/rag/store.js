import {createHash} from 'crypto';

const INDEX_VERSION = "v1";

export function generateHash(input) {
  return createHash('sha256').update(`${INDEX_VERSION}:${input}`).digest('hex');
}

export async function isUnchanged(db, slug, contentHash) {
    const {rowCount} = await db.query(
        `SELECT 1 FROM documents WHERE slug = $1 AND content_hash = $2`,
        [slug, contentHash]
    );
    return rowCount > 0;
}

// doc: {id, slug, source_type, title, module_id, body_md, content_hash}
// chunks: {id, document_id, position, heading, page_number, content, embedding}
// vectors (768)
export async function saveDocument(db, doc, chunks, vectors){
    if (chunks.length == 0 || chunks.length != vectors.length) {
        throw new Error(`Chunks and vectors must have the same length and cannot be empty, ${chunks.length} chunks != ${vectors.length} vectors`);
    }

    const client = await db.connect();

    try {
        await client.query('BEGIN');
        const {rows: [{id}]} = await client.query(
            `INSERT INTO documents (slug, source_type, title, module_id, body_md, content_hash)
             VALUES ($1, $2, $3, $4, $5, $6)
             ON CONFLICT (slug) DO UPDATE SET
                source_type = EXCLUDED.source_type,
                title = EXCLUDED.title,
                module_id = EXCLUDED.module_id,
                body_md = EXCLUDED.body_md,
                content_hash = EXCLUDED.content_hash,
                indexed_at = NOW()
             RETURNING id`,
            [doc.slug, doc.sourceType, doc.title, doc.moduleId ?? null, doc.bodyMd ?? null, doc.contentHash]
        )

        await client.query(
            `DELETE FROM document_chunks WHERE document_id = $1`,
            [id]
        );

        for (const [i, c] of chunks.entries()) {
            await client.query(
                `INSERT INTO document_chunks (document_id, position, heading, page_number, content, embedding)
                VALUES ($1, $2, $3, $4, $5, $6)`,
                [id, i, c.heading, c.page ?? null, c.content, JSON.stringify(vectors[i])]
            );
        }

        await client.query('COMMIT');
    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    } finally {
        client.release();
    }
}

export async function removeDocument(db, slugs) {
    if (slugs.length === 0) throw new Error("Danh sách tài liệu rỗng, kiểm tra lại đường dẫn");
    const {rowCount} = await db.query(
        `DELETE FROM documents WHERE slug <> ALL($1::text[])`,
        [slugs]
    );

    return rowCount;
}

export async function searchChunks(db, queryVector, limit = 5) {
    const {rows} = await db.query(
        `SELECT slug, source_type, module_id, title, heading, page_number, content, 1 - distance AS score
        FROM (
            SELECT d.slug, d.source_type, d.module_id, d.title, 
                dc.heading, dc.page_number, dc.content,
                dc.embedding <=> $1::vector AS distance,
                row_number() OVER (PARTITION BY d.id ORDER BY dc.embedding <=> $1::vector) AS rank_in_doc
            FROM document_chunks dc
            JOIN documents d ON d.id = dc.document_id
        ) ranked
        WHERE rank_in_doc <= 2
        ORDER BY distance 
        LIMIT $2`,
        [JSON.stringify(queryVector), limit]
    );

    return rows;
}

    