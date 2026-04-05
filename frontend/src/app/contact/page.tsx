import { ContactForm } from "@/components/sections/contact-form";
import { Section } from "@/components/ui/section";

export default function ContactPage() {
  return (
    <div>
      <Section
        eyebrow="Contact"
        title="Discuss your EMC requirements"
        description="Share your technical context, constraints, and timeline. You will receive a response aligned with your project scope."
      >
        <div className="grid gap-6 md:grid-cols-[1fr_1.4fr]">
          <div className="rounded-lg border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700">
            <p className="font-semibold text-slate-900">EMC4U</p>
            <p className="mt-3">
              478 chemin de la Decouverte
              <br />
              Mini parc 3 - CS 676 24
              <br />
              31 676 LABEGE cedex (France)
            </p>
            <p className="mt-3">+33 (0) 5 54 54 57 07</p>
            <p>contact@emc4u.fr</p>
          </div>
          <ContactForm />
        </div>
      </Section>
    </div>
  );
}
