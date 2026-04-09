import type { BookListProps } from '../types'
import { BookItem } from './BookItem'

export function BookList({
  books,
  onRemoveBook,
  onToggleBookStatus,
  removingBookId,
  updatingBookId,
}: BookListProps) {
  if (books.length === 0) {
    return <p className="empty">Nenhum livro cadastrado.</p>
  }

  return (
    <ul className="book-list">
      {books.map((book) => (
        <BookItem
          key={book._id}
          book={book}
          onRemoveBook={onRemoveBook}
          onToggleBookStatus={onToggleBookStatus}
          isRemoving={removingBookId === book._id}
          isUpdatingStatus={updatingBookId === book._id}
        />
      ))}
    </ul>
  )
}
