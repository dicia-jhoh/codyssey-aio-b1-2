import { useCallback } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Alert from '../components/Alert.jsx';
import AsyncView from '../components/AsyncView.jsx';
import Card from '../components/Card.jsx';
import ConfirmButton from '../components/ConfirmButton.jsx';
import RatingStars from '../components/RatingStars.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import { useNotifications } from '../context/NotificationContext.jsx';
import { useRepository } from '../context/RepositoryContext.jsx';
import { useAsyncAction } from '../hooks/useAsyncAction.js';
import { useItemDetail } from '../hooks/useItemDetail.js';

const dateText = (iso) => new Date(iso).toLocaleString('ko-KR', { dateStyle: 'medium', timeStyle: 'short' });

// `/items/:id` — 상세. 주소의 :id 를 읽어 그 1건을 불러오고, 수정·삭제로 이어진다.
export default function BookDetailPage() {
  const { id } = useParams();
  const { item, status, error, reload } = useItemDetail(id);
  const repository = useRepository();
  const { notify } = useNotifications();
  const navigate = useNavigate();

  const removeBook = useCallback(() => repository.remove(id), [repository, id]);
  const removal = useAsyncAction(removeBook);

  async function handleDelete() {
    const { ok } = await removal.run();
    if (ok) {
      notify(`「${item.title}」 기록을 삭제했습니다.`);
      navigate('/items', { replace: true }); // 목록으로 이동 → 목록이 다시 불러와 갱신된다
    }
  }

  return (
    <div className="page">
      <p>
        <Link to="/items">← 내 서재로</Link>
      </p>
      <AsyncView
        status={status}
        error={error}
        onRetry={reload}
        loadingMessage="기록을 불러오는 중…"
        emptyMessage={`${id}번 기록을 찾을 수 없습니다.`}
        emptyAction={<Link to="/items">목록으로 돌아가기</Link>}
      >
        {item && (
          <Card
            title={item.title}
            footer={
              <div className="detail-actions">
                <Link className="btn btn-secondary btn-md" to={`/items/${item.id}/edit`}>
                  수정
                </Link>
                <ConfirmButton
                  label="삭제"
                  confirmMessage="이 기록을 삭제할까요? 되돌릴 수 없습니다."
                  confirmLabel="삭제"
                  loading={removal.pending}
                  onConfirm={handleDelete}
                />
              </div>
            }
          >
            {removal.error && <Alert tone="error">삭제에 실패했습니다. {removal.error.message}</Alert>}
            <dl className="detail">
              <dt>지은이</dt>
              <dd>{item.author}</dd>
              <dt>상태</dt>
              <dd>
                <StatusBadge status={item.status} />
              </dd>
              <dt>별점</dt>
              <dd>
                <RatingStars value={item.rating} />
              </dd>
              <dt>메모</dt>
              <dd className="detail-memo">{item.memo || '—'}</dd>
              <dt>기록</dt>
              <dd>
                {dateText(item.createdAt)} 작성 · {dateText(item.updatedAt)} 수정
              </dd>
            </dl>
          </Card>
        )}
      </AsyncView>
    </div>
  );
}
