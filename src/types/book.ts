export interface Book {
  id: number;
  title: string;
  author: string;
  authorId: string;
  image: string;
  summary: string;
  pages: number;
  published: number | null;
  genre: string;
  rating: number;
}