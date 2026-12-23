import Image from "next/image";
import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return <Link href="/" className={light ? "logo logo-light" : "logo"} aria-label="Salt & Serendipity home">
    <Image src="/images/logo-wordmark.png" alt="" width={900} height={390} sizes="180px" loading={light ? "lazy" : "eager"} />
  </Link>;
}
