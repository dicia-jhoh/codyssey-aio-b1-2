import { validateBook } from '../validateBook.js';
import { RepositoryError } from './errors.js';

// ⚠ 개발·테스트 전용 저장소. 데이터는 이 브라우저(localStorage) 또는 메모리에만 있다.
// 과제의 「원격 CRUD」는 supabaseRepository 가 맡는다 — 이 구현은 Supabase 없이 화면 흐름을
// 확인하고 자동 테스트를 돌리기 위한 대역(test double)이다.
//
// supabaseRepository 와 같은 약속(인터페이스)을 지킨다:
//   list() → Book[] (최신 생성 순)   get(id) → Book | null
//   create(input) → Book            update(id, input) → Book    remove(id) → void
// 실패는 전부 RepositoryError 로 던진다.

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const copy = (book) => ({ ...book });

export function createMemoryRepository({
  seed = [],
  storage = null,
  storageKey = 'booklog.books',
  latencyMs = 0,
  shouldFail = () => false,
  now = () => new Date(),
} = {}) {
  let books = load();

  function load() {
    if (storage) {
      try {
        const saved = storage.getItem(storageKey);
        if (saved !== null) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) return parsed.map(copy);
        }
      } catch {
        // 깨진 저장값은 버리고 seed 로 다시 시작한다(개발용 저장소라 복구보다 단순함을 고른다).
      }
    }
    return seed.map(copy);
  }

  // 저장소에 먼저 쓰고, 성공했을 때만 메모리 값을 바꾼다. 쓰기가 막혔는데(용량 초과·차단) 성공한 척하면
  // 다음 요청이 저장소를 다시 읽는 순간 방금 만든 기록이 사라져 보인다.
  function commit(next) {
    if (storage) {
      try {
        storage.setItem(storageKey, JSON.stringify(next));
      } catch (cause) {
        throw new RepositoryError('unknown', '이 브라우저 저장 공간(localStorage)에 쓰지 못했습니다. 용량·차단 설정을 확인하세요.', {
          cause,
        });
      }
    }
    books = next;
  }

  async function step(operation) {
    if (latencyMs > 0) await sleep(latencyMs);
    if (shouldFail(operation)) {
      throw new RepositoryError('network', '네트워크 오류로 서버에 닿지 못했습니다. (memory 모드 실패 시뮬레이션)');
    }
    // 다른 탭이나 개발자 도구에서 바꾼 저장값도 반영한다(storage 가 없으면 메모리 값 그대로).
    if (storage) books = load();
  }

  function parseId(id) {
    const text = String(id);
    return /^\d+$/.test(text) ? Number(text) : null;
  }

  function checked(input) {
    const { valid, errors, value } = validateBook(input);
    if (!valid) {
      throw new RepositoryError('validation', Object.values(errors)[0], { details: errors });
    }
    return value;
  }

  return {
    backend: 'memory',

    async list() {
      await step('list');
      return [...books]
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt) || b.id - a.id)
        .map(copy);
    },

    async get(id) {
      await step('get');
      const key = parseId(id);
      const found = books.find((book) => book.id === key);
      return found ? copy(found) : null;
    },

    async create(input) {
      await step('create');
      const value = checked(input);
      const stamp = now().toISOString();
      const book = {
        id: books.reduce((max, b) => Math.max(max, b.id), 0) + 1,
        ...value,
        createdAt: stamp,
        updatedAt: stamp,
      };
      commit([...books, book]);
      return copy(book);
    },

    async update(id, input) {
      await step('update');
      const value = checked(input);
      const key = parseId(id);
      const index = books.findIndex((book) => book.id === key);
      if (index === -1) throw new RepositoryError('not_found', '수정할 기록을 찾을 수 없습니다.');
      const book = { ...books[index], ...value, updatedAt: now().toISOString() };
      commit(books.map((b, i) => (i === index ? book : b)));
      return copy(book);
    },

    async remove(id) {
      await step('remove');
      const key = parseId(id);
      if (!books.some((book) => book.id === key)) {
        throw new RepositoryError('not_found', '삭제할 기록을 찾을 수 없습니다.');
      }
      commit(books.filter((book) => book.id !== key));
    },
  };
}
