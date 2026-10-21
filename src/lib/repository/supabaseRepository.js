import { createClient } from '@supabase/supabase-js';
import { validateBook } from '../validateBook.js';
import { RepositoryError, fromSupabaseError } from './errors.js';

// 원격 저장소 — Supabase(PostgREST) 의 books 테이블. 스키마·RLS 는 supabase/schema.sql.
// memoryRepository 와 같은 약속(list/get/create/update/remove)을 지킨다.

export const TABLE = 'books';
const COLUMNS = 'id,title,author,status,rating,memo,created_at,updated_at';

// DB 행(snake_case) ↔ 화면 모양(camelCase)
export function toBook(row) {
  return {
    id: Number(row.id),
    title: row.title,
    author: row.author,
    status: row.status,
    rating: Number(row.rating ?? 0),
    memo: row.memo ?? '',
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function toRow(input) {
  const { valid, errors, value } = validateBook(input);
  if (!valid) throw new RepositoryError('validation', Object.values(errors)[0], { details: errors });
  return { title: value.title, author: value.author, status: value.status, rating: value.rating, memo: value.memo };
}

function isId(id) {
  return /^\d+$/.test(String(id));
}

export function createSupabaseRepository({ url, anonKey, client, fetch } = {}) {
  const supabase =
    client ??
    createClient(url, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
      ...(fetch ? { global: { fetch } } : {}),
    });

  // supabase-js 는 실패해도 throw 하지 않고 { data, error, status } 를 돌려준다 → 여기서 throw 로 바꾼다.
  async function run(query) {
    let result;
    try {
      result = await query;
    } catch (cause) {
      throw fromSupabaseError(cause, 0);
    }
    if (result.error) throw fromSupabaseError(result.error, result.status);
    return result.data;
  }

  return {
    backend: 'supabase',

    async list() {
      const rows = await run(
        supabase.from(TABLE).select(COLUMNS).order('created_at', { ascending: false }).order('id', { ascending: false }),
      );
      return rows.map(toBook);
    },

    async get(id) {
      // /items/abc 같은 주소는 서버에 묻지 않고 「없음」 — bigint 열에 문자열을 보내면 400 이 난다.
      if (!isId(id)) return null;
      const row = await run(supabase.from(TABLE).select(COLUMNS).eq('id', id).maybeSingle());
      return row ? toBook(row) : null;
    },

    async create(input) {
      const row = await run(supabase.from(TABLE).insert(toRow(input)).select(COLUMNS).single());
      return toBook(row);
    },

    async update(id, input) {
      const values = toRow(input);
      if (!isId(id)) throw new RepositoryError('not_found', '수정할 기록을 찾을 수 없습니다.');
      // RLS 가 막으면 PostgREST 는 오류 대신 「0행 수정」으로 답한다 → 돌려받은 행 수로 판정.
      const rows = await run(supabase.from(TABLE).update(values).eq('id', id).select(COLUMNS));
      if (rows.length === 0) {
        throw new RepositoryError('not_found', '수정할 기록이 없거나 수정 권한(RLS)이 없습니다.');
      }
      return toBook(rows[0]);
    },

    async remove(id) {
      if (!isId(id)) throw new RepositoryError('not_found', '삭제할 기록을 찾을 수 없습니다.');
      const rows = await run(supabase.from(TABLE).delete().eq('id', id).select('id'));
      if (rows.length === 0) {
        throw new RepositoryError('not_found', '삭제할 기록이 없거나 삭제 권한(RLS)이 없습니다.');
      }
    },
  };
}
