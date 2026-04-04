import Link from "next/link";

import { Section } from "@/components/ui/section";
import { getArticles } from "@/lib/api";

export default async function Home() {
  const articles = await getArticles();
  const latestArticles = articles.slice(0, 3);

  return (
    <div>
      <section className="border-b border-slate-200 bg-slate-950 text-white">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-16 md:grid-cols-[1.6fr_1fr] md:py-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
              Electromagnetic Compatibility Consulting
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              EMC expertise and software methods for mission-critical engineering programs.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 md:text-lg">
              EMC4U supports industry, aerospace, and research teams with preventive EMC
              analysis, decision-oriented software methods, and targeted engineering support
              from architecture definition to qualification.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-slate-900"
              >
                Contact
              </Link>
              <Link
                href="/expertise"
                className="rounded-md border border-slate-500 px-4 py-2 text-sm font-semibold text-white"
              >
                View Expertise
              </Link>
            </div>
          </div>
          <div className="rounded-lg border border-slate-700 bg-slate-900/70 p-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-300">Why teams work with EMC4U</p>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-200">
              <li>PhD-level EMC expertise with 15+ years in aerospace engineering environments.</li>
              <li>Preventive approach focused on risk reduction before integration bottlenecks.</li>
              <li>Project-specific software methods for faster and more reliable technical decisions.</li>
            </ul>
          </div>
        </div>
      </section>

      <Section
        eyebrow="Services"
        title="Technical support where EMC decisions matter"
        description="Focused interventions for engineering organizations that require traceable methods, measurable margins, and credible technical deliverables."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: "EMC Consulting",
              text: "System-level and equipment-level EMC analysis for architecture choices, integration readiness, and anomaly resolution.",
            },
            {
              title: "Custom Software",
              text: "Project-specific numerical methods to evaluate EMC risks, sensitivities, and design margins early.",
            },
            {
              title: "Technical Support & Training",
              text: "Practical support and focused training to align project teams on EMC requirements and execution methods.",
            },
          ].map((item) => (
            <article key={item.title} className="rounded-lg border border-slate-200 bg-white p-5">
              <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">{item.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Process"
        title="A structured engineering process"
        description="Interventions are aligned with project milestones so EMC constraints remain visible, quantifiable, and actionable."
      >
        <ol className="grid gap-3 md:grid-cols-4">
          {[
            "Project scope review and EMC risk mapping",
            "Architecture-level analysis and requirement framing",
            "Modeling, simulation, and technical trade-off support",
            "Recommendations, verification path, and implementation guidance",
          ].map((step, index) => (
            <li key={step} className="rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-700">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Step {index + 1}</p>
              <p className="mt-2">{step}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        eyebrow="Credibility"
        title="Expert-led and publication-backed"
        description="EMC4U is founded by Laurent Patier (PhD in EMC), with over 15 years of aerospace experience and an established publication record in electromagnetic modeling and signal integrity."
      >
        <div className="rounded-lg border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700">
          Intervention scope includes preventive EMC methodologies, magnetic cleanliness,
          grounding network analysis, and uncertainty-aware simulation approaches used in
          industrial and research programs.
          <div className="mt-4">
            <Link href="/about" className="font-medium text-slate-900 underline">
              Learn more about the founder and background
            </Link>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Resources"
        title="Latest articles and technical references"
        description="Selected content on EMC methodology, system integration constraints, and engineering decision practices."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {latestArticles.map((article) => (
            <article key={article.slug} className="rounded-lg border border-slate-200 bg-white p-5">
              <h3 className="text-lg font-semibold text-slate-900">{article.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">{article.excerpt}</p>
              <Link
                href={`/resources/${article.slug}`}
                className="mt-4 inline-block text-sm font-medium text-slate-900 underline"
              >
                Read article
              </Link>
            </article>
          ))}
        </div>
      </Section>

      <Section
        title="Need support on a current EMC challenge?"
        description="Share your project context and constraints to define an intervention scope adapted to your objectives."
      >
        <Link
          href="/contact"
          className="inline-flex rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
        >
          Contact EMC4U
        </Link>
      </Section>
    </div>
  );
}
