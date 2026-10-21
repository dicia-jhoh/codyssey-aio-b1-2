import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import BookForm from '../components/BookForm.jsx';
import { useNotifications } from '../context/NotificationContext.jsx';
import { useRepository } from '../context/RepositoryContext.jsx';
import { useAsyncAction } from '../hooks/useAsyncAction.js';
import { EMPTY_BOOK } from '../lib/books.js';

// `/items/new` — 등록. 저장에 성공하면 알림을 띄우고 새 기록의 상세로 이동한다.
export default function BookCreatePage() {
  const repository = useRepository();
  const { notify } = useNotifications();
  const navigate = useNavigate();
  const createBook = useCallback((values) => repository.create(values), [repository]);
  const { run, pending, error } = useAsyncAction(createBook);

  async function handleSubmit(values) {
    const { ok, result } = await run(values);
    if (ok) {
      notify(`「${result.title}」 기록을 저장했습니다.`);
      navigate(`/items/${result.id}`);
    }
  }

  return (
    <div className="page">
      <h1>새 기록</h1>
      <BookForm initialValues={EMPTY_BOOK} onSubmit={handleSubmit} submitLabel="저장" submitting={pending} submitError={error} onCancel={() => navigate('/items')} />
    </div>
  );
}
