import { Link } from "react-router-dom";
import type { Author } from "../types/author";
import SafeImage from "./SafeImage";

type AuthorCardProps = {
  author: Author;
};

export default function AuthorCard({ author }: AuthorCardProps) {
  return (
    <article>
      <Link to={`/autores/${author.id}`}>
      <SafeImage src={author.image} alt={`Foto de ${author.fullName}`} width={150} />
        <h2>{author.fullName}</h2>
      </Link>
      <p>{author.location}</p>
    </article>
  );
}