import Image from "next/image";

type AvatarProps = {
  src: string;
  alt?: string;
  /** Rendered size in CSS pixels. */
  size: number;
  className?: string;
};

export function Avatar({ src, alt = "", size, className = "" }: AvatarProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={`shrink-0 rounded-full object-cover ${className}`}
    />
  );
}
