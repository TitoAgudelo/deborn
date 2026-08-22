"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const nav = [["Home", "/"], ["Services", "/services"], ["Projects", "/projects"], ["About", "/about-us"], ["Contact", "/contact"]] as const;
const isActive = (pathname: string, href: string) => href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-white/15 bg-[#111a18]/95 text-white backdrop-blur"><div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12"><Link href="/" aria-label="DeBorn Construction home" className="block w-36 sm:w-44"><Image src="/assets/images/logo-horizontal.svg" alt="DeBorn Construction" width={350} height={60} priority className="h-auto w-full brightness-0 invert" /></Link><nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">{nav.map(([label, href]) => { const active = isActive(pathname, href); return <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`site-nav-link ${active ? "site-nav-link-active" : ""}`}>{label}</Link>; })}<Link href="/contact" className="ml-2 bg-[#d9a441] px-5 py-3 text-xs font-bold uppercase tracking-[.13em] text-[#111a18] transition duration-200 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9a441]">Bid / inquiry</Link></nav><button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label="Toggle navigation" className="rounded p-2 text-[#d9a441] transition duration-200 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9a441] lg:hidden">{open ? <X size={25} /> : <Menu size={25} />}</button></div>{open && <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-white/15 bg-[#111a18] px-5 pb-6 pt-3 lg:hidden">{nav.map(([label, href]) => { const active = isActive(pathname, href); return <Link onClick={() => setOpen(false)} key={href} href={href} aria-current={active ? "page" : undefined} className={`site-nav-link block border-b border-white/10 py-4 text-sm ${active ? "site-nav-link-active" : ""}`}>{label}</Link>; })}<Link onClick={() => setOpen(false)} href="/contact" className="mt-5 block bg-[#d9a441] px-5 py-3 text-center text-xs font-bold uppercase tracking-[.13em] text-[#111a18] transition duration-200 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9a441]">Bid / inquiry</Link></nav>}</header>;
}
