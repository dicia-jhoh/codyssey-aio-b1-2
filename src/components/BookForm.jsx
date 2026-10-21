import { STATUS_OPTIONS, LIMITS } from '../lib/books.js';
import { useBookForm } from '../hooks/useBookForm.js';
import Alert from './Alert.jsx';
import Button from './Button.jsx';
import Card from './Card.jsx';
import RatingStars from './RatingStars.jsx';
import SelectField from './SelectField.jsx';
import StatusBadge from './StatusBadge.jsx';
import TextField from './TextField.jsx';

// 등록·수정이 같이 쓰는 폼. initialValues(빈 값 ↔ 기존 값)와 submitLabel 만 다르게 넘긴다.
// 저장(onSubmit) 자체는 페이지가 한다 — 폼은 「검증된 값」을 넘길 뿐이다.
export default function BookForm({ initialValues, onSubmit, submitLabel, submitting = false, submitError, onCancel }) {
  const { values, setField, errors, validation, markSubmitted } = useBookForm(initialValues);

  function handleSubmit(event) {
    event.preventDefault();
    markSubmitted();
    if (!validation.valid || submitting) return; // 필수값이 비었으면 제출하지 않는다
    onSubmit(validation.value);
  }

  const errorCount = Object.keys(errors).length;

  return (
    <div className="form-layout">
      <form className="book-form" onSubmit={handleSubmit} noValidate>
        {submitError && (
          <Alert tone="error">
            저장에 실패했습니다. {submitError.message}
          </Alert>
        )}
        {errorCount > 0 && <Alert tone="warning">입력값을 확인하세요 — {errorCount}개 항목에 문제가 있습니다.</Alert>}

        <TextField label="제목" name="title" value={values.title} onChange={setField} error={errors.title} required maxLength={LIMITS.title} disabled={submitting} />
        <TextField label="지은이" name="author" value={values.author} onChange={setField} error={errors.author} required maxLength={LIMITS.author} disabled={submitting} />
        <SelectField label="읽기 상태" name="status" value={values.status} onChange={setField} options={STATUS_OPTIONS} error={errors.status} disabled={submitting} />
        <RatingStars value={values.rating} onChange={setField} error={errors.rating} disabled={submitting} />
        <TextField label="메모" name="memo" value={values.memo} onChange={setField} error={errors.memo} maxLength={LIMITS.memo} multiline placeholder="기억하고 싶은 문장이나 느낌" disabled={submitting} />

        <div className="form-actions">
          <Button type="submit" loading={submitting}>
            {submitting ? '저장 중…' : submitLabel}
          </Button>
          {onCancel && (
            <Button variant="ghost" onClick={onCancel} disabled={submitting}>
              취소
            </Button>
          )}
        </div>
      </form>

      {/* 입력 → state → 미리보기: 칸에 글자를 칠 때마다 이 카드가 바로 바뀐다 */}
      <Card title="미리보기" className="preview">
        <div className="book-card-head">
          <h3>{values.title.trim() || '(제목 없음)'}</h3>
          <StatusBadge status={values.status} />
        </div>
        <p className="book-card-author">{values.author.trim() || '(지은이 없음)'}</p>
        <RatingStars value={values.rating} />
        {values.memo.trim() && <p className="book-card-memo">{values.memo}</p>}
      </Card>
    </div>
  );
}
