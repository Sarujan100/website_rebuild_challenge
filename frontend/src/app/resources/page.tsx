import { ResourcesOverview } from "@/components/sections/resources-overview";
import { Section } from "@/components/ui/section";
import { getArticles, getPublications } from "@/lib/api";

export default async function ResourcesPage() {
  const [articles, publications] = await Promise.all([
    getArticles(),
    getPublications(),
  ]);

  return (
    <div>
      <Section
        eyebrow="Resources"
        title="Articles and technical publications"
        description="Technical content covering EMC methods, testing strategy, and engineering decision frameworks."
      >
        <ResourcesOverview articles={articles} publications={publications} />
      </Section>
    </div>
  );
}
