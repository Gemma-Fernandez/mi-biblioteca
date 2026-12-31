import type { Book } from "../types/book";
import type { Author, AuthorWithBooks } from "../types/author";

const API_URL = import.meta.env.VITE_API_URL;

async function request<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`);

  if (!response.ok) {
    throw new Error(`Error ${response.status}`);
  }

  return response.json();
}

export function getBooks() {
  return request<Book[]>("/books");
}
export function getBook(id: string) {
  return request<Book>(`/books/${id}`);
}
export function getAuthors() {
  return request<Author[]>("/authors");
}

export function getAuthor(id: string) {
  return request<AuthorWithBooks>(`/authors/${id}?_embed=books`);
}