import { SEED_BOOKS } from '../books.js';
import { createMemoryRepository } from './memoryRepository.js';
import { createSupabaseRepository } from './supabaseRepository.js';

export { RepositoryError } from './errors.js';
export { createMemoryRepository, createSupabaseRepository };

// memory 모드에서 「요청 실패」 화면을 일부러 보려면 개발자 도구 콘솔에서:
//   localStorage.setItem('booklog.simulate', 'error')   → 모든 요청 실패
//   localStorage.removeItem('booklog.simulate')         → 원래대로
export const SIMULATE_KEY = 'booklog.simulate';

export function createRepository(config, { storage = null } = {}) {
  if (config.backend === 'memory') {
    return createMemoryRepository({
      seed: SEED_BOOKS,
      storage,
      latencyMs: 400, // 로딩 스피너가 눈에 보이도록 원격 요청처럼 조금 늦게 답한다
      shouldFail: () => storage?.getItem(SIMULATE_KEY) === 'error',
    });
  }
  return createSupabaseRepository({ url: config.supabaseUrl, anonKey: config.supabaseAnonKey });
}
