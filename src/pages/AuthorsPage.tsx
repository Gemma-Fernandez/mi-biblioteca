import { useEffect, useState } from "react";
import AuthorCard from "../components/AuthorCard";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import { getAuthors } from "../services/api";
import type { Author } from "../types/author";

export default function AuthorsPage() {
    const [authors, setAuthors] = useState<Author[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getAuthors()
            .then((data) => setAuthors(data))
            .catch(() => setError("No se han podido cargar los autores. Inténtalo de nuevo más tarde."))
            .finally(() => setLoading(false));
    }, []);   //pide los autores al entrar en la página, solo una vez, por eso el array vacío

    if (loading) return <Loading text="Cargando autores..." />;
    if (error) return <ErrorMessage message={error} />;

    return (
        <>
            <h1>Autores</h1>
            {authors.map((author) => (
                <AuthorCard key={author.id} author={author} />
            ))}
        </>
    );
}