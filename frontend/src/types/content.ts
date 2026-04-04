export type Article = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  published_at: string;
};

export type Publication = {
  id: number;
  title: string;
  event_name: string;
  year: number;
  summary: string;
};

export type LeadPayload = {
  name: string;
  email: string;
  message: string;
  inquiryType: "consulting" | "software" | "training" | "general";
};
