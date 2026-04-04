import Link from "next/link";
import { notFound } from "next/navigation";

import { Section } from "@/components/ui/section";
import { getArticleBySlug } from "@/lib/api";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ResourceDetailPage({ params }: Props) {
  const { slug } = await params;
  let article = null;

  try {
    article = await getArticleBySlug(slug);
  } catch {
    notFound();
  }

  if (!article) {
    notFound();
  }

  return (
    <div>
      <Section title={article.title} description={article.excerpt}>
        <article className="rounded-lg border border-slate-200 bg-white p-6">
          <p className="text-sm leading-relaxed text-slate-700">{article.content}</p>
        </article>
        <Link href="/resources" className="mt-4 inline-block text-sm font-medium text-slate-900 underline">
          Back to resources
        </Link>
      </Section>
    </div>
  );
}
