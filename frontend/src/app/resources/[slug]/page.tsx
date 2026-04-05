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

        <div className="mt-8 overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-white">
          <div className="border-b border-orange-500/60 bg-gradient-to-r from-slate-950 via-slate-900 to-blue-950 px-6 py-12 text-center">
            <p className="text-lg italic text-slate-300">Explore EMC4U software methods</p>
            <h2 className="mx-auto mt-3 max-w-4xl text-3xl font-bold uppercase tracking-wide md:text-5xl">
              Improve engineering reliability from early project phases
            </h2>
            <Link
              href="/software"
              className="mt-6 inline-block border-2 border-orange-400 bg-slate-300 px-6 py-3 text-base font-semibold text-slate-900 transition hover:bg-white"
            >
              View EMC4U software
            </Link>
          </div>

          <div className="border-t border-orange-500/60 bg-gradient-to-r from-slate-950 via-slate-900 to-blue-950 px-6 py-12 text-center">
            <p className="text-2xl italic text-slate-300">Need technical input for your project?</p>
            <h2 className="mt-2 text-4xl font-bold uppercase tracking-wide md:text-6xl">Contact EMC4U</h2>
            <Link
              href="/contact"
              className="mt-6 inline-block border-2 border-orange-400 bg-slate-300 px-6 py-3 text-base font-semibold text-slate-900 transition hover:bg-white"
            >
              Request a technical discussion
            </Link>
          </div>
        </div>

        <Link href="/resources" className="mt-4 inline-block text-sm font-medium text-slate-900 underline">
          Back to resources
        </Link>
      </Section>
    </div>
  );
}
