import Image from "next/image";
import Link from "next/link";
import { ContactLink } from "./ContactLink";

export function Header() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="logo" href="/" aria-label="Art of Freelancing Karachi home">
          <Image src="/images/logo.png" alt="" width={512} height={160} sizes="170px" loading="eager" />
        </Link>
        <nav aria-label="Main navigation">
          <Link href="/courses">Courses</Link>
          <Link href="/campus">Campus</Link>
          <Link className="nav-about" href="/about">About</Link>
          <ContactLink className="button button-small" />
        </nav>
      </div>
    </header>
  );
}
