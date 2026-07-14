"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Dashboard" },
  { href: "/log", label: "Log" },
  { href: "/analysis", label: "Analysis" },
  { href: "/calendar", label: "Calendar" },
];

export function Nav() {
  const pathname = usePathname();
  return <nav className="border-b border-gray-200 bg-white px-4 sm:px-6"><div className="mx-auto flex h-14 max-w-6xl items-center justify-between"><span className="text-base font-semibold tracking-tight text-indigo-600">Headache Tracker <span className="font-normal text-gray-400">Demo</span></span><div className="flex items-center gap-1">{links.map(({ href, label }) => { const active = href === "/" ? pathname === "/" : pathname.startsWith(href); return <Link key={href} href={href} className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${active ? "bg-indigo-50 text-indigo-700" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"}`}>{label}</Link>; })}</div><span className="hidden text-sm text-gray-400 sm:block">Synthetic data</span></div></nav>;
}
