import { useCallback, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import AsyncView from '../components/AsyncView.jsx';
import BookList from '../components/BookList.jsx';
import EmptyState from '../components/EmptyState.jsx';
import FilterBar from '../components/FilterBar.jsx';
import { useItems } from '../hooks/useItems.js';

// `/items` — 목록. 데이터(items)는 훅이, 거르기 조건(statusFilter·query)은 이 페이지가 가진다.
export default function BookListPage() {
  const { items, status, error, reload } = useItems();
  const [statusFilter, setStatusFilter] = useState('all');
  const [query, setQuery] = useState('');

  // 거르기 결과는 state 로 따로 두지 않고 계산한다(원본과 어긋날 일이 없다).
  // useMemo — 같은 items·조건이면 다시 계산하지 않는다.
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (book) =>
        (statusFilter === 'all' || book.status === statusFilter) &&
        (!q || book.title.toLowerCase().includes(q) || book.author.toLowerCase().includes(q)),
    );
  }, [items, statusFilter, query]);

  const counts = useMemo(() => {
    const result = { all: items.length };
    for (const book of items) result[book.status] = (result[book.status] ?? 0) + 1;
    return result;
  }, [items]);

  // useCallback — FilterBar 에 넘기는 함수가 매번 새로 만들어지지 않게 한다.
  const resetFilters = useCallback(() => {
    setStatusFilter('all');
    setQuery('');
  }, []);

  return (
    <div className="page">
      <div className="page-head">
        <h1>내 서재</h1>
        <Link className="btn btn-primary btn-md" to="/items/new">
          + 새 기록
        </Link>
      </div>
      <AsyncView
        status={status}
        error={error}
        onRetry={reload}
        isEmpty={items.length === 0}
        loadingMessage="목록을 불러오는 중…"
        emptyAction={<Link className="btn btn-primary btn-md" to="/items/new">첫 기록 쓰기</Link>}
      >
        <FilterBar status={statusFilter} query={query} onStatusChange={setStatusFilter} onQueryChange={setQuery} counts={counts} />
        <p className="result-count" aria-live="polite">
          {visible.length}권 표시 중
        </p>
        {visible.length === 0 ? (
          <EmptyState
            icon="🔍"
            message="조건에 맞는 기록이 없습니다."
            action={
              <button type="button" className="btn btn-secondary btn-md" onClick={resetFilters}>
                거르기 초기화
              </button>
            }
          />
        ) : (
          <BookList books={visible} />
        )}
      </AsyncView>
    </div>
  );
}
