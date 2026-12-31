import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import { getAuthor } from "../services/api";
import BookCard from "../components/BookCard";
import type { AuthorWithBooks } from "../types/author";
import SafeImage from "../components/SafeImage";

export default function AuthorDetailPage() {
    const [author, setAuthor] = useState<AuthorWithBooks | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const { id = "" } = useParams();

    useEffect(() => {
        getAuthor(id)
            .then((data) => setAuthor(data))
            .catch((err: Error) =>
                setError(
                    err.message === "Error 404"
                        ? "Este autor no existe."
                        : "No se ha podido cargar el autor. Inténtalo de nuevo más tarde."
                )
            )
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <Loading text="Cargando autor..." />;
    if (error) return <ErrorMessage message={error} />;
    if (!author) return null;

    return (
        <article>
            <Link to="/autores">← Volver a autores</Link>
            <h1>{author.fullName}</h1>
            <SafeImage src={author.image} alt={`Foto de ${author.fullName}`} width={200} />
            <p>{author.location}</p>
            <p>{author.description}</p>

            <h2>Libros</h2>
            {author.books.map((book) => (
                <BookCard key={book.id} book={book} />
            ))}
        </article>
    );
}
