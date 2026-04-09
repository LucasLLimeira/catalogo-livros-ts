import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import type { BookFormProps, BookStatus } from '../types'

export function BookForm({ onAddBook, isSubmitting }: BookFormProps) {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [status, setStatus] = useState<BookStatus>('Não lido')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const normalizedTitle = title.trim()
    const normalizedAuthor = author.trim()

    if (!normalizedTitle || !normalizedAuthor) {
      return
    }

    await onAddBook({
      title: normalizedTitle,
      author: normalizedAuthor,
      status,
    })

    setTitle('')
    setAuthor('')
    setStatus('Não lido')
  }

  function handleStatusChange(event: ChangeEvent<HTMLSelectElement>) {
    setStatus(event.target.value as BookStatus)
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Título"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <input
        type="text"
        placeholder="Autor"
        value={author}
        onChange={(event) => setAuthor(event.target.value)}
      />
      <select value={status} onChange={handleStatusChange}>
        <option value="Não lido">Não lido</option>
        <option value="Lido">Lido</option>
      </select>
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Salvando...' : 'Adicionar livro'}
      </button>
    </form>
  )
}
