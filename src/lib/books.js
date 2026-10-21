// 「책 기록」 한 건의 모양과 화면 문구. 저장소(memory·supabase)와 화면이 같은 모양을 쓴다.
//   { id, title, author, status, rating, memo, createdAt, updatedAt }

export const STATUS_OPTIONS = [
  { value: 'wish', label: '읽고 싶음' },
  { value: 'reading', label: '읽는 중' },
  { value: 'done', label: '다 읽음' },
];

export const STATUS_VALUES = STATUS_OPTIONS.map((option) => option.value);

export function statusLabel(status) {
  return STATUS_OPTIONS.find((option) => option.value === status)?.label ?? '알 수 없음';
}

export const LIMITS = { title: 100, author: 50, memo: 1000 };

export const EMPTY_BOOK = { title: '', author: '', status: 'wish', rating: 0, memo: '' };

// memory 백엔드 첫 실행용 예시 데이터(supabase/schema.sql 의 seed 와 같은 4권).
export const SEED_BOOKS = [
  {
    id: 1,
    title: '어린 왕자',
    author: '앙투안 드 생텍쥐페리',
    status: 'done',
    rating: 5,
    memo: '가장 중요한 것은 눈에 보이지 않는다.',
    createdAt: '2026-10-01T09:00:00.000Z',
    updatedAt: '2026-10-01T09:00:00.000Z',
  },
  {
    id: 2,
    title: '데미안',
    author: '헤르만 헤세',
    status: 'reading',
    rating: 0,
    memo: '새는 알에서 나오려고 투쟁한다.',
    createdAt: '2026-10-05T09:00:00.000Z',
    updatedAt: '2026-10-05T09:00:00.000Z',
  },
  {
    id: 3,
    title: '코스모스',
    author: '칼 세이건',
    status: 'wish',
    rating: 0,
    memo: '',
    createdAt: '2026-10-10T09:00:00.000Z',
    updatedAt: '2026-10-10T09:00:00.000Z',
  },
  {
    id: 4,
    title: '이기적 유전자',
    author: '리처드 도킨스',
    status: 'done',
    rating: 4,
    memo: '유전자의 눈으로 본 진화.',
    createdAt: '2026-10-15T09:00:00.000Z',
    updatedAt: '2026-10-15T09:00:00.000Z',
  },
];
