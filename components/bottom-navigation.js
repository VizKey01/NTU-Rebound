"use client";

import Link from "next/link";
import { Activity, ClipboardPenLine, House, ShieldCheck, Sparkles } from "lucide-react";
import { useRebound } from "@/components/rebound-provider";

const links = [
  { href: "/", label: "Home", icon: House },
  { href: "/intake", label: "Intake", icon: ClipboardPenLine },
  { href: "/plan", label: "Plan", icon: Sparkles },
  { href: "/progress", label: "Progress", icon: Activity },
  { href: "/readiness", label: "Ready", icon: ShieldCheck },
];

export function BottomNavigation() {
  const { pathname, copy } = useRebound();

  return (
    <nav className="bottom-nav" aria-label="Primary">
      {links.map(({ href, label, icon: Icon }) => (
        <Link
          className={`nav-link ${pathname === href ? "is-active" : ""}`}
          href={href}
          key={href}
        >
          <Icon size={18} />
          <span>{copy.nav[label.toLowerCase()]}</span>
        </Link>
      ))}
    </nav>
  );
}
