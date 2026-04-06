import { Section } from "@/components/ui/section";

export default function ExpertisePage() {
  return (
    <div>
      <Section
        eyebrow="Expertise"
        title="EMC engineering for complex industrial systems"
        description="EMC4U supports teams from early architecture review to testing and anomaly resolution with methods aligned to program constraints."
      >
        <p className="mb-6 text-sm leading-relaxed text-slate-700">
          Our approach is preventive, not reactive. We help identify EMC risks before they become integration bottlenecks, using structured methods and traceable analysis.
        </p>
      </Section>

      <Section title="Service lines">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              title: "System EMC Architecture",
              problem: "EMC risks identified too late during integration and test phases.",
              solution:
                "Early mapping of perturbation sources, susceptible functions, coupling paths, and control points.",
            },
            {
              title: "EMC Testing & Validation",
              problem: "Late test failures increase schedule pressure and redesign effort.",
              solution:
                "Pre-compliance strategy, test planning, and targeted checks before qualification campaigns.",
            },
            {
              title: "Anomaly Resolution",
              problem: "Performance degradation observed during tests or operation.",
              solution:
                "Root-cause analysis with practical mitigation paths compatible with project schedule and constraints.",
            },
          ].map((item) => (
            <article key={item.title} className="rounded-lg border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-3 text-sm text-slate-600">
                <strong>Problem:</strong> {item.problem}
              </p>
              <p className="mt-2 text-sm text-slate-700">
                <strong>Approach:</strong> {item.solution}
              </p>
            </article>
          ))}
        </div>
      </Section>
    </div>
  );
}
