import Image from "next/image";

type EditorialImageProps = {
  src: string;
  alt: string;
  sizes: string;
  preload?: boolean;
  className?: string;
};

export default function EditorialImage({
  src,
  alt,
  sizes,
  preload = false,
  className = "object-cover",
}: EditorialImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      preload={preload}
      sizes={sizes}
      className={className}
    />
  );
}
