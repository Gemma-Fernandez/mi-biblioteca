import { useState } from "react";

type SafeImageProps = {
  src: string;
  alt: string;
  width: number;
};

export default function SafeImage({ src, alt, width }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) return <p>Imagen no disponible</p>;

  return (
    <img src={src} alt={alt} width={width} onError={() => setFailed(true)} />
  );
}