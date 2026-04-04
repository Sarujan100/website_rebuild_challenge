import { Article, LeadPayload, Publication } from "@/types/content";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api";

async function handle<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const text = await response.text();
    let parsedMessage = "";

    try {
      const json = JSON.parse(text) as { error?: string | Array<{ message?: string }> };
      if (Array.isArray(json.error) && json.error[0]?.message) {
        parsedMessage = json.error[0].message;
      }
      if (typeof json.error === "string") {
        parsedMessage = json.error;
      }
    } catch {
      parsedMessage = "";
    }

    throw new Error(parsedMessage || text || `Request failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export async function getArticles(): Promise<Article[]> {
  const response = await fetch(`${API_BASE_URL}/articles`, {
    next: { revalidate: 60 },
  });

  return handle<Article[]>(response);
}

export async function getArticleBySlug(slug: string): Promise<Article> {
  const response = await fetch(`${API_BASE_URL}/articles/${slug}`, {
    cache: "no-store",
  });

  return handle<Article>(response);
}

export async function getPublications(): Promise<Publication[]> {
  const response = await fetch(`${API_BASE_URL}/publications`, {
    next: { revalidate: 60 },
  });

  return handle<Publication[]>(response);
}

export async function createLead(payload: LeadPayload): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/leads`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  await handle(response);
}
