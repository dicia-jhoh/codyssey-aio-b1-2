import { LIMITS, STATUS_VALUES } from './books.js';

// 폼 값 → { valid, errors: {필드: 메시지}, value: 다듬은 값 }.
// 순수 함수라 폼(화면)·저장소(마지막 방어선)·테스트가 같은 규칙을 공유한다.
export function validateBook(input = {}) {
  const value = {
    title: String(input.title ?? '').trim(),
    author: String(input.author ?? '').trim(),
    status: String(input.status ?? ''),
    rating: Number(input.rating ?? 0),
    memo: String(input.memo ?? '').trim(),
  };
  const errors = {};

  if (!value.title) errors.title = '제목을 입력하세요.';
  else if (value.title.length > LIMITS.title) errors.title = `제목은 ${LIMITS.title}자 이하로 입력하세요.`;

  if (!value.author) errors.author = '지은이를 입력하세요.';
  else if (value.author.length > LIMITS.author) errors.author = `지은이는 ${LIMITS.author}자 이하로 입력하세요.`;

  if (!STATUS_VALUES.includes(value.status)) errors.status = '읽기 상태를 고르세요.';

  if (!Number.isInteger(value.rating) || value.rating < 0 || value.rating > 5) {
    errors.rating = '별점은 0~5 사이 정수여야 합니다.';
  } else if (value.status === 'done' && value.rating === 0) {
    errors.rating = '다 읽은 책은 별점(1~5)을 골라 주세요.';
  }

  if (value.memo.length > LIMITS.memo) errors.memo = `메모는 ${LIMITS.memo}자 이하로 입력하세요.`;

  return { valid: Object.keys(errors).length === 0, errors, value };
}
