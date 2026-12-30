type LoadingProps = {
  text?: string;
};

export default function Loading({ text = "Cargando..." }: LoadingProps) {
  return <p role="status">{text}</p>;
}