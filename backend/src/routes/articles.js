const express = require("express");

function buildArticlesRouter({ supabase }) {
  const router = express.Router();

  router.get("/", async (_req, res) => {
    if (!supabase) {
      return res.status(503).json({ error: "Supabase is not configured" });
    }

    const { data, error } = await supabase
      .from("articles")
      .select("id, title, slug, excerpt, content, published_at")
      .order("published_at", { ascending: false });

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    return res.json(data);
  });

  router.get("/:slug", async (req, res) => {
    if (!supabase) {
      return res.status(503).json({ error: "Supabase is not configured" });
    }

    const { data, error } = await supabase
      .from("articles")
      .select("id, title, slug, excerpt, content, published_at")
      .eq("slug", req.params.slug)
      .single();

    if (error) {
      if (error.code === "PGRST116") {
        return res.status(404).json({ error: "Article not found" });
      }
      return res.status(500).json({ error: error.message });
    }

    return res.json(data);
  });

  return router;
}

module.exports = { buildArticlesRouter };
