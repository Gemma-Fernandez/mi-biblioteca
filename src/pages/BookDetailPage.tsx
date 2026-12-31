import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import { getBook } from "../services/api";
import type { Book } from "../types/book";
import SafeImage from "../components/SafeImage";

export default function BookDetailPage() {
  const { id = "" } = useParams();
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getBook(id)
      .then((data) => setBook(data))
      .catch((err: Error) =>
        setError(
          err.message === "Error 404"
            ? "Este libro no existe."
            : "No se ha podido cargar el libro. Inténtalo de nuevo más tarde."
        )
      )
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loading text="Cargando libro..." />;
  if (error) return <ErrorMessage message={error} />;
  if (!book) return null;

  return (
    <article>
      <Link to="/libros">← Volver a libros</Link>
      <h1>{book.title}</h1>
      <SafeImage src={book.image} alt={`Portada de ${book.title}`} width={200} />
      <p>Autor: {book.author}</p>
      <p>Publicado: {book.published ?? "Año desconocido"}</p>
      <p>Género: {book.genre}</p>
      <p>Páginas: {book.pages}</p>
      <p>Valoración: {book.rating} / 5</p>
      <p>Resumen: {book.summary}</p>

    </article>
  );
}