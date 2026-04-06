import Link from "next/link";
import { notFound } from "next/navigation";

import { Section } from "@/components/ui/section";
import { getArticleBySlug, getArticles } from "@/lib/api";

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

  const wordCount = article.content.split(/\s+/).length;
  const readTime = Math.ceil(wordCount / 200);
  const publicationDate = new Date(article.published_at).toLocaleDateString('en-GB');
  
  // Get all articles to show related content
  const allArticles = await getArticles();
  const relatedArticles = allArticles.filter((a) => a.slug !== slug).slice(0, 2);

  return (
    <div>
      <Section title={article.title} description={article.excerpt}>
        <div className="grid gap-6 md:grid-cols-[1fr_280px]">
          {/* Main content */}
          <article className="rounded-lg border border-slate-200 bg-white p-6 md:p-8">
            <div className="mb-6 flex items-center gap-3 text-xs text-slate-600">
              <span>{publicationDate}</span>
              <span>•</span>
              <span>{readTime} min read</span>
            </div>
            
            <div className="prose prose-sm max-w-none text-slate-700">
              <p className="text-base leading-relaxed">{article.content}</p>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="space-y-4">
            {/* CTA Box 1 */}
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">Explore Software</p>
              <h3 className="mt-2 text-sm font-semibold text-slate-900">EMC4U Methods</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-700">
                Learn about our engineering software for early EMC decisions.
              </p>
              <Link
                href="/software"
                className="mt-3 inline-block text-xs font-medium text-slate-900 underline"
              >
                View →
              </Link>
            </div>

            {/* CTA Box 2 */}
            <div className="rounded-lg border border-slate-900 bg-slate-900 p-5 text-white">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-300">Start a project</p>
              <h3 className="mt-2 text-sm font-semibold">Contact EMC4U</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-200">
                Discuss your EMC requirements with our team.
              </p>
              <Link
                href="/contact"
                className="mt-3 inline-block text-xs font-medium text-white underline"
              >
                Get in touch →
              </Link>
            </div>

            {/* Related articles */}
            {relatedArticles.length > 0 && (
              <div className="rounded-lg border border-slate-200 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">Related</p>
                <div className="mt-3 space-y-3">
                  {relatedArticles.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/resources/${rel.slug}`}
                      className="block text-xs text-slate-700 underline hover:text-slate-900"
                    >
                      {rel.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        <Link href="/resources" className="mt-6 inline-block text-sm font-medium text-slate-900 underline">
          ← Back to resources
        </Link>
      </Section>
    </div>
  );
}
