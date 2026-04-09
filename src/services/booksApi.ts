import axios from 'axios'
import type { Book, BookStatus, CreateBookInput } from '../types'

const BOOKS_RESOURCE = import.meta.env.VITE_BOOKS_RESOURCE || 'livros'
const PROD_BASE_URL = import.meta.env.VITE_CRUDCRUD_API_BASE || ''
const PROD_API_URL_FROM_ENV = import.meta.env.VITE_CRUDCRUD_API_URL || ''

const PROD_API_URL = PROD_API_URL_FROM_ENV
  ? PROD_API_URL_FROM_ENV
  : `${PROD_BASE_URL.replace(/\/+$/, '')}/${BOOKS_RESOURCE}`

const API_URL = import.meta.env.DEV ? '/api' : PROD_API_URL

function getRequestErrorMessage(error: unknown, action: string): string {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status
    const responseText = String(error.response?.data || '').toLowerCase()

    if (responseText.includes('endpoint has expired')) {
      return `Falha ao ${action}. O endpoint do crudcrud expirou. Gere uma nova URL e atualize o arquivo .env.local.`
    }

    if (status === 404) {
      return `Falha ao ${action}. A chave do crudcrud pode ter expirado. Gere uma nova URL e atualize o arquivo .env.local.`
    }

    if (status === 400) {
      return `Falha ao ${action}. Verifique se a URL da API está correta e se os campos enviados estão válidos.`
    }

    if (!error.response) {
      return `Falha ao ${action}. Verifique conexão, proxy do Vite e a URL da API.`
    }
  }

  return `Falha ao ${action}.`
}

export async function getBooks(): Promise<Book[]> {
  try {
    const response = await axios.get<Book[]>(API_URL)
    return response.data
  } catch (error) {
    throw new Error(getRequestErrorMessage(error, 'carregar os livros'))
  }
}

export async function addBook(bookData: CreateBookInput): Promise<Book> {
  try {
    const response = await axios.post<Book>(API_URL, bookData)
    return response.data
  } catch (error) {
    throw new Error(getRequestErrorMessage(error, 'adicionar o livro'))
  }
}

export async function deleteBook(bookId: string): Promise<void> {
  try {
    await axios.delete(`${API_URL}/${bookId}`)
  } catch (error) {
    throw new Error(getRequestErrorMessage(error, 'remover o livro'))
  }
}

export async function updateBookStatus(book: Book, status: BookStatus): Promise<void> {
  try {
    await axios.put(`${API_URL}/${book._id}`, {
      title: book.title,
      author: book.author,
      status,
    })
  } catch (error) {
    throw new Error(getRequestErrorMessage(error, 'atualizar o status do livro'))
  }
}
