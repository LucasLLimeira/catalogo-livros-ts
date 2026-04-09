export type BookStatus = 'Lido' | 'Não lido'

export interface Book {
  _id: string
  title: string
  author: string
  status: BookStatus
}

export interface CreateBookInput {
  title: string
  author: string
  status: BookStatus
}

export interface BookFormProps {
  onAddBook: (bookData: CreateBookInput) => Promise<void>
  isSubmitting: boolean
}

export interface BookItemProps {
  book: Book
  onRemoveBook: (bookId: string) => Promise<void>
  onToggleBookStatus: (book: Book) => Promise<void>
  isRemoving: boolean
  isUpdatingStatus: boolean
}

export interface BookListProps {
  books: Book[]
  onRemoveBook: (bookId: string) => Promise<void>
  onToggleBookStatus: (book: Book) => Promise<void>
  removingBookId: string | null
  updatingBookId: string | null
}
