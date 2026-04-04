"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { Article, Publication } from "@/types/content";

type Props = {
  articles: Article[];
  publications: Publication[];
};

type Filter = "all" | "articles" | "publications";

export function ResourcesOverview({ articles, publications }: Props) {
  const [filter, setFilter] = useState<Filter>("all");

  const rows = useMemo(() => {
    const articleRows = articles.map((item) => ({
      kind: "article" as const,
      title: item.title,
      subtitle: new Date(item.published_at).toLocaleDateString("en-GB"),
      summary: item.excerpt,
      href: `/resources/${item.slug}`,
    }));

    const publicationRows = publications.map((item) => ({
      kind: "publication" as const,
      title: item.title,
      subtitle: `${item.event_name} - ${item.year}`,
      summary: item.summary,
      href: null,
    }));

    if (filter === "articles") {
      return articleRows;
    }
    if (filter === "publications") {
      return publicationRows;
    }

    return [...articleRows, ...publicationRows];
  }, [articles, filter, publications]);

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {[
          { label: "All", value: "all" },
          { label: "Articles", value: "articles" },
          { label: "Publications", value: "publications" },
        ].map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => setFilter(option.value as Filter)}
            className={`rounded-md border px-3 py-2 text-sm transition ${
              filter === option.value
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-300 text-slate-700 hover:bg-slate-100"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4">
        {rows.map((row) => (
          <article key={`${row.kind}-${row.title}`} className="rounded-lg border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{row.kind}</p>
            <h3 className="mt-2 text-lg font-semibold text-slate-900">{row.title}</h3>
            <p className="mt-1 text-sm text-slate-600">{row.subtitle}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">{row.summary}</p>
            {row.href ? (
              <Link href={row.href} className="mt-4 inline-block text-sm font-medium text-slate-900 underline">
                Read article
              </Link>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  );
}
