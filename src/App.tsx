import { useEffect, useState } from 'react'
import { BookForm } from './components/BookForm'
import { BookList } from './components/BookList'
import { addBook, deleteBook, getBooks, updateBookStatus } from './services/booksApi'
import type { Book, BookStatus, CreateBookInput } from './types'

function getErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error) {
    return error.message
  }

  return fallback
}

function App() {
  const [books, setBooks] = useState<Book[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [removingBookId, setRemovingBookId] = useState<string | null>(null)
  const [updatingBookId, setUpdatingBookId] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    void loadBooks()
  }, [])

  async function loadBooks() {
    setIsLoading(true)
    setErrorMessage(null)

    try {
      const data = await getBooks()
      setBooks(data)
    } catch (error) {
      setErrorMessage(
        getErrorMessage(
          error,
          'Não foi possível carregar os livros. Verifique sua URL da API.',
        ),
      )
    } finally {
      setIsLoading(false)
    }
  }

  async function handleAddBook(bookData: CreateBookInput) {
    setIsSubmitting(true)
    setErrorMessage(null)

    try {
      const createdBook = await addBook(bookData)
      setBooks((currentBooks) => [createdBook, ...currentBooks])
    } catch (error) {
      setErrorMessage(
        getErrorMessage(error, 'Não foi possível adicionar o livro.'),
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleRemoveBook(bookId: string) {
    setRemovingBookId(bookId)
    setErrorMessage(null)

    try {
      await deleteBook(bookId)
      setBooks((currentBooks) =>
        currentBooks.filter((currentBook) => currentBook._id !== bookId),
      )
    } catch (error) {
      setErrorMessage(getErrorMessage(error, 'Não foi possível remover o livro.'))
    } finally {
      setRemovingBookId(null)
    }
  }

  async function handleToggleBookStatus(book: Book) {
    setUpdatingBookId(book._id)
    setErrorMessage(null)

    const nextStatus: BookStatus = book.status === 'Lido' ? 'Não lido' : 'Lido'

    try {
      await updateBookStatus(book, nextStatus)

      setBooks((currentBooks) =>
        currentBooks.map((currentBook) =>
          currentBook._id === book._id
            ? { ...currentBook, status: nextStatus }
            : currentBook,
        ),
      )
    } catch (error) {
      setErrorMessage(
        getErrorMessage(error, 'Não foi possível atualizar o status do livro.'),
      )
    } finally {
      setUpdatingBookId(null)
    }
  }

  return (
    <main className="app">
      <h1>Catálogo de Livros</h1>

      <BookForm onAddBook={handleAddBook} isSubmitting={isSubmitting} />

      {errorMessage ? <p className="error">{errorMessage}</p> : null}

      {isLoading ? (
        <p className="loading">Carregando livros...</p>
      ) : (
        <BookList
          books={books}
          onRemoveBook={handleRemoveBook}
          onToggleBookStatus={handleToggleBookStatus}
          removingBookId={removingBookId}
          updatingBookId={updatingBookId}
        />
      )}
    </main>
  )
}

export default App
