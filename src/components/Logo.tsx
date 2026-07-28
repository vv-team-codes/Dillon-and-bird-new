import Link from "next/link";
import Image from "next/image";

type LogoProps = {
  footer?: boolean;
};

export function Logo({ footer = false }: LogoProps) {
  return (
    <Link className={`db-brand ${footer ? "db-footer-brand" : ""}`} href="#top" aria-label="Dillon & Bird home">
      <Image
        src="/dillonbird/images/logo-transparent.png"
        alt="Dillon & Bird"
        width={396}
        height={114}
        priority={!footer}
        className="db-logo-img"
      />
    </Link>
  );
}
