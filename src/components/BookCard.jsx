import { memo } from 'react';
import { Link } from 'react-router-dom';
import RatingStars from './RatingStars.jsx';
import StatusBadge from './StatusBadge.jsx';

// 책 1권 요약 카드. compact 면 메모를 빼고 한 줄로 줄인다(홈의 「최근 기록」).
// React.memo — 검색어를 칠 때마다 목록이 다시 그려져도, book 이 그대로인 카드는 건너뛴다.
function BookCard({ book, compact = false }) {
  return (
    <Link to={`/items/${book.id}`} className={`book-card${compact ? ' book-card-compact' : ''}`}>
      <div className="book-card-head">
        <h3>{book.title}</h3>
        <StatusBadge status={book.status} />
      </div>
      <p className="book-card-author">{book.author}</p>
      {!compact && (
        <>
          <RatingStars value={book.rating} />
          {book.memo && <p className="book-card-memo">{book.memo}</p>}
        </>
      )}
    </Link>
  );
}

export default memo(BookCard);
