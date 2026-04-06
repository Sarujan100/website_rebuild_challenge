import { Section } from "@/components/ui/section";

export default function SoftwarePage() {
  return (
    <div>
      <Section
        eyebrow="Software"
        title="Engineering software for EMC decision support"
        description="EMC4U develops focused software methods for early EMC decisions, test preparation, and traceable technical reviews."
      >
        <p className="mb-6 text-sm leading-relaxed text-slate-700">
          Our tools are built for engineers, not marketers. Each addresses a specific decision point in your EMC workflow with transparent assumptions and audit-ready output.
        </p>
      </Section>

      <Section title="Software families">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              name: "SYSTEM",
              id: "system",
              value: "Build a preventive EMC control plan for full-system integration scenarios and interface risks.",
            },
            {
              name: "MAGNETISM",
              id: "magnetism",
              value:
                "Track magnetic cleanliness constraints and evaluate layout impacts on sensitive payloads.",
            },
            {
              name: "CABLES",
              id: "cables",
              value:
                "Analyze grounding network and cable architecture options against conducted disturbance risks.",
            },
          ].map((item) => (
            <article id={item.id} key={item.name} className="scroll-mt-28 rounded-lg border border-slate-200 bg-white p-5">
              <h3 className="text-lg font-semibold text-slate-900">{item.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">{item.value}</p>
            </article>
          ))}
        </div>
      </Section>
    </div>
  );
}
