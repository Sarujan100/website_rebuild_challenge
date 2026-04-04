import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-slate-50">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-10 text-sm text-slate-700 md:grid-cols-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">EMC4U</p>
          <p className="mt-3 leading-relaxed">
            Electromagnetic compatibility consulting and software methods for industry,
            aerospace, and research teams.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Solutions</p>
          <ul className="mt-3 space-y-2">
            <li>
              <Link href="/expertise" className="hover:text-slate-950">
                EMC Consulting
              </Link>
            </li>
            <li>
              <Link href="/software" className="hover:text-slate-950">
                Software Methods
              </Link>
            </li>
            <li>
              <Link href="/resources" className="hover:text-slate-950">
                Publications & Resources
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Contact</p>
          <p className="mt-3 leading-relaxed">
            Toulouse area, France
            <br />
            contact@emc4u.fr
            <br />
            +33 (0) 5 54 54 57 07
          </p>
        </div>
      </div>
    </footer>
  );
}
