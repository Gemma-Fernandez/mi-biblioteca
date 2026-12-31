import type { Book } from "./book";

export interface Author {
  id: string;
  fullName: string;
  image: string;
  location: string;
  description: string;
}

export interface AuthorWithBooks extends Author {
  books: Book[];
}