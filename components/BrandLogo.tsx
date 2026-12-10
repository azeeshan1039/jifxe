import Image from "next/image";
import Link from "next/link";

const sizes = {
  sm: "h-7",
  md: "h-9",
  lg: "h-[52px]",
} as const;

export function BrandLogo({
  href = "/",
  invert = false,
  size = "md",
  className = "",
}: {
  href?: string | null;
  invert?: boolean;
  size?: keyof typeof sizes;
  className?: string;
}) {
  const image = (
    <Image
      src={invert ? "/brand/logo-white.png" : "/brand/logo.png"}
      alt="JIFXE"
      width={971}
      height={507}
      className={`${sizes[size]} w-auto ${className}`.trim()}
      priority
    />
  );

  if (!href) return image;
  return (
    <Link href={href} aria-label="JIFXE home" className="inline-flex items-center">
      {image}
    </Link>
  );
}
