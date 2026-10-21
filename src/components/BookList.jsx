import BookCard from './BookCard.jsx';

// 카드 목록. books 가 바뀌면 보이는 카드가 바뀐다.
export default function BookList({ books, compact = false }) {
  return (
    <ul className={`book-list${compact ? ' book-list-compact' : ''}`}>
      {books.map((book) => (
        <li key={book.id}>
          <BookCard book={book} compact={compact} />
        </li>
      ))}
    </ul>
  );
}
