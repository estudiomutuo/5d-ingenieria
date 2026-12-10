import Image from "next/image";

type LogoProps = { variant?: "dark" | "light"; alt: string; className?: string };

const sources = {
  dark: { src: "/images/logo-navbar.svg", width: 230, height: 61 },
  light: { src: "/images/logo-footer.svg", width: 416, height: 105 },
};

export default function Logo({ variant = "dark", alt, className = "" }: LogoProps) {
  const { src, width, height } = sources[variant];
  return (
    <Image src={src} width={width} height={height} alt={alt} priority={variant === "dark"} className={className} />
  );
}
