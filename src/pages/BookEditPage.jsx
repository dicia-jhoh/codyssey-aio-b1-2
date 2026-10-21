import { useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AsyncView from '../components/AsyncView.jsx';
import BookForm from '../components/BookForm.jsx';
import { useNotifications } from '../context/NotificationContext.jsx';
import { useRepository } from '../context/RepositoryContext.jsx';
import { useAsyncAction } from '../hooks/useAsyncAction.js';
import { useItemDetail } from '../hooks/useItemDetail.js';

// `/items/:id/edit` — 수정. 기존 값을 불러와 폼에 채우고, 저장하면 상세로 돌아간다.
export default function BookEditPage() {
  const { id } = useParams();
  const { item, status, error, reload } = useItemDetail(id);
  const repository = useRepository();
  const { notify } = useNotifications();
  const navigate = useNavigate();
  const updateBook = useCallback((values) => repository.update(id, values), [repository, id]);
  const save = useAsyncAction(updateBook);

  async function handleSubmit(values) {
    const { ok, result } = await save.run(values);
    if (ok) {
      notify(`「${result.title}」 기록을 수정했습니다.`);
      navigate(`/items/${result.id}`);
    }
  }

  return (
    <div className="page">
      <h1>기록 수정</h1>
      <AsyncView status={status} error={error} onRetry={reload} loadingMessage="기록을 불러오는 중…" emptyMessage={`${id}번 기록을 찾을 수 없습니다.`}>
        {item && (
          <BookForm
            initialValues={{ title: item.title, author: item.author, status: item.status, rating: item.rating, memo: item.memo }}
            onSubmit={handleSubmit}
            submitLabel="수정 저장"
            submitting={save.pending}
            submitError={save.error}
            onCancel={() => navigate(`/items/${item.id}`)}
          />
        )}
      </AsyncView>
    </div>
  );
}
