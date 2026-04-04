const express = require("express");

function buildPublicationsRouter({ supabase }) {
  const router = express.Router();

  router.get("/", async (_req, res) => {
    if (!supabase) {
      return res.status(503).json({ error: "Supabase is not configured" });
    }

    const { data, error } = await supabase
      .from("publications")
      .select("id, title, event_name, year, summary")
      .order("year", { ascending: false });

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    return res.json(data);
  });

  return router;
}

module.exports = { buildPublicationsRouter };
