const dotenv = require("dotenv");

const { getEnv } = require("../src/config/env");
const { createSupabaseClient } = require("../src/lib/supabase");

dotenv.config();

const articles = [
  {
    title: "Preventive EMC in Early System Design",
    slug: "preventive-emc-early-system-design",
    excerpt:
      "How to reduce late-stage EMC issues by introducing control points early in architecture decisions.",
    content:
      "Electromagnetic compatibility should be addressed before major design freeze decisions. A preventive method reduces redesign loops and keeps technical margins under control throughout the program.",
    published_at: "2026-02-20",
  },
  {
    title: "Grounding Networks for Industrial Equipment",
    slug: "grounding-networks-industrial-equipment",
    excerpt: "A practical overview of grounding topology choices and their impact on conducted disturbances.",
    content:
      "Grounding topology directly influences return current paths and conducted susceptibility. Early reviews of bonding points and shielding interfaces improve integration robustness and reduce late surprises.",
    published_at: "2026-01-18",
  },
  {
    title: "Magnetic Cleanliness in Sensitive Payloads",
    slug: "magnetic-cleanliness-sensitive-payloads",
    excerpt: "Managing magnetic perturbations and susceptible equipment before AIT phases.",
    content:
      "Magnetic cleanliness is difficult to recover late in development. A structured approach identifies magnetic emitters, sensitive sensors, and architecture constraints at system level before integration.",
    published_at: "2025-12-04",
  },
];

const publications = [
  {
    title: "M4U method for early-stage satellite EMC modeling with uncertainty handling",
    event_name: "EMC & SI Expert Day",
    year: 2025,
    summary: "Multi-solver approach dedicated to early design trade-offs in aerospace systems.",
  },
  {
    title: "Preventive EMC analysis for UHF/L/S band interference scenarios",
    event_name: "CNES Expert Community",
    year: 2024,
    summary: "Methodology focused on preventing decimetric interference during architecture phases.",
  },
  {
    title: "Sensitivity Analysis Framework for PCB EMC and Signal Integrity",
    event_name: "URSI AT RASC",
    year: 2024,
    summary: "Framework for evaluating uncertainty-driven margin drift in PCB-level EMC studies.",
  },
];

async function main() {
  const env = getEnv();
  const supabase = createSupabaseClient(env);

  if (!supabase) {
    throw new Error("Supabase is not configured. Check SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.");
  }

  const { error: deleteArticlesError } = await supabase.from("articles").delete().gte("id", 0);
  if (deleteArticlesError) {
    throw new Error(`Failed to clear articles: ${deleteArticlesError.message}`);
  }

  const { error: insertArticlesError } = await supabase.from("articles").insert(articles);
  if (insertArticlesError) {
    throw new Error(`Failed to insert articles: ${insertArticlesError.message}`);
  }

  const { error: deletePublicationsError } = await supabase.from("publications").delete().gte("id", 0);
  if (deletePublicationsError) {
    throw new Error(`Failed to clear publications: ${deletePublicationsError.message}`);
  }

  const { error: insertPublicationsError } = await supabase.from("publications").insert(publications);
  if (insertPublicationsError) {
    throw new Error(`Failed to insert publications: ${insertPublicationsError.message}`);
  }

  console.log(`Synced ${articles.length} articles and ${publications.length} publications.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
