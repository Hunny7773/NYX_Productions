import Link from "next/link";
import type { ReactNode } from "react";

export function MagneticLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return <Link href={href} className={`magnetic-link ${className}`}>{children}</Link>;
}
