import { Section } from "@/components/ui/section";

export default function SoftwarePage() {
  return (
    <div>
      <Section
        eyebrow="Software"
        title="Engineering software tailored to EMC decisions"
        description="EMC4U develops focused software methods to support early EMC decisions with faster setup and stronger traceability than generic workflows."
      />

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
