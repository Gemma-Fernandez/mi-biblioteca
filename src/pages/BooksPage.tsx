import { useEffect, useState } from "react";
import BookCard from "../components/BookCard";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import { getBooks } from "../services/api";
import type { Book } from "../types/book";

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getBooks()
      .then((data) => setBooks(data))
      .catch(() => setError("No se han podido cargar los libros. Inténtalo de nuevo más tarde."))
      .finally(() => setLoading(false));
  }, []);   //pide los libros al entrar en la página, solo una vez, por eso el array vacío

  if (loading) return <Loading text="Cargando libros..." />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <>
      <h1>Libros</h1>
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </>
  );
}