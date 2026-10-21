import { Link } from 'react-router-dom';
import AsyncView from '../components/AsyncView.jsx';
import BookList from '../components/BookList.jsx';
import Card from '../components/Card.jsx';
import { useItems } from '../hooks/useItems.js';
import { STATUS_OPTIONS } from '../lib/books.js';

// `/` — 한눈에 보기: 상태별 권수 + 최근 기록 3권.
export default function HomePage() {
  const { items, status, error, reload } = useItems();

  return (
    <div className="page">
      <h1>나의 독서 기록</h1>
      <p className="lead">읽고 싶은 책, 읽는 중인 책, 다 읽은 책을 한곳에 적어 두세요.</p>
      <AsyncView
        status={status}
        error={error}
        onRetry={reload}
        isEmpty={items.length === 0}
        loadingMessage="서재를 불러오는 중…"
        emptyAction={<Link className="btn btn-primary btn-md" to="/items/new">첫 기록 쓰기</Link>}
      >
        <div className="stats">
          {STATUS_OPTIONS.map((option) => (
            <Card key={option.value} className="stat">
              <p className="stat-number">{items.filter((b) => b.status === option.value).length}</p>
              <p>{option.label}</p>
            </Card>
          ))}
        </div>
        <h2>최근 기록</h2>
        <BookList books={items.slice(0, 3)} compact />
        <p>
          <Link to="/items">전체 {items.length}권 보기 →</Link>
        </p>
      </AsyncView>
    </div>
  );
}
