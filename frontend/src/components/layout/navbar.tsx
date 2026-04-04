import Link from "next/link";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/expertise", label: "Expertise" },
  { href: "/software", label: "Software" },
  { href: "/about", label: "About" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-sm font-semibold tracking-[0.2em] text-slate-900">
          EMC4U
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-slate-700 transition hover:text-slate-950"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="rounded-md border border-slate-300 px-3 py-2 text-xs font-medium uppercase tracking-wide text-slate-800 transition hover:bg-slate-100"
        >
          Project Inquiry
        </Link>
      </div>
    </header>
  );
}
