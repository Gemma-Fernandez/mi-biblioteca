import { Link } from "react-router-dom";
import type { Book } from "../types/book";

type BookCardProps = {
  book: Book;
};

export default function BookCard({ book }: BookCardProps) {
  return (
    <article>
      <Link to={`/libros/${book.id}`}>
        <img src={book.image} alt={`Portada de ${book.title}`} width="150" />
        <h2>{book.title}</h2>
      </Link>
      <p>{book.author}</p>
      <p>{book.genre}</p>
    </article>
  );
}