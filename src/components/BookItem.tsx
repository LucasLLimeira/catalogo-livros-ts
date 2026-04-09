import type { BookItemProps } from '../types'

export function BookItem({
  book,
  onRemoveBook,
  onToggleBookStatus,
  isRemoving,
  isUpdatingStatus,
}: BookItemProps) {
  return (
    <li className="book-item">
      <div className="book-item__content">
        <h3>{book.title}</h3>
        <p>{book.author}</p>
        <span className={`badge ${book.status === 'Lido' ? 'badge--read' : 'badge--unread'}`}>
          {book.status}
        </span>
      </div>

      <div className="book-item__actions">
        <button
          type="button"
          onClick={() => onToggleBookStatus(book)}
          disabled={isUpdatingStatus}
        >
          {isUpdatingStatus
            ? 'Atualizando...'
            : book.status === 'Lido'
              ? 'Marcar como não lido'
              : 'Marcar como lido'}
        </button>
        <button
          type="button"
          className="danger"
          onClick={() => onRemoveBook(book._id)}
          disabled={isRemoving}
        >
          {isRemoving ? 'Removendo...' : 'Remover'}
        </button>
      </div>
    </li>
  )
}
