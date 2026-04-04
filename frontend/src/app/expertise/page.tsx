import { Section } from "@/components/ui/section";

export default function ExpertisePage() {
  return (
    <div>
      <Section
        eyebrow="Expertise"
        title="EMC consulting for complex electronic systems"
        description="EMC4U supports engineering teams from early architecture reviews to anomaly resolution with traceable methods aligned to program constraints."
      />

      <Section title="Service lines">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              title: "System EMC Architecture",
              problem: "EMC risks identified too late during integration and test phases.",
              solution:
                "Early mapping of perturbators, susceptible functions, coupling paths, and control points.",
            },
            {
              title: "Signal & Power Integrity",
              problem: "Insufficient margins on sensitive electronic chains.",
              solution:
                "Multi-scale analysis from system level down to equipment and board-level constraints.",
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
