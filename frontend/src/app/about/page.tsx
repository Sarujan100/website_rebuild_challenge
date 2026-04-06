import { Section } from "@/components/ui/section";

export default function AboutPage() {
  return (
    <div>
      <Section
        eyebrow="About"
        title="Founder-led expertise"
        description="EMC4U is led by Laurent Patier, PhD in electromagnetic compatibility, with over 15 years in aerospace engineering and a sustained publication record in EMC methods."
      >
        <div className="rounded-lg border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700">
          EMC4U was created to deliver practical EMC expertise, testing support, and
          software-driven engineering methods for industrial and research organizations.
          Work focuses on preventive analysis, robust integration strategies, and
          measurable performance margins across project phases.
        </div>
      </Section>

      <Section title="Key milestones">
        <ul className="grid gap-3 md:grid-cols-3">
          <li className="rounded-lg border border-slate-200 bg-white p-5 text-sm text-slate-700">
            <p className="font-semibold text-slate-900">2007</p>
            <p className="mt-2">Dual Master background in EMC and microelectronics engineering.</p>
          </li>
          <li className="rounded-lg border border-slate-200 bg-white p-5 text-sm text-slate-700">
            <p className="font-semibold text-slate-900">2010</p>
            <p className="mt-2">PhD in EMC methods and start of long-term aerospace program work.</p>
          </li>
          <li className="rounded-lg border border-slate-200 bg-white p-5 text-sm text-slate-700">
            <p className="font-semibold text-slate-900">2023+</p>
            <p className="mt-2">EMC4U founded with focus on expert consulting and software solutions.</p>
          </li>
        </ul>
      </Section>
    </div>
  );
}
