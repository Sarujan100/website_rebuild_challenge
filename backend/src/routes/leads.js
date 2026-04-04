const express = require("express");
const { z } = require("zod");

const leadSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.email().max(200),
  message: z.string().min(10).max(3000),
  inquiryType: z
    .enum(["consulting", "software", "training", "general"])
    .optional()
    .default("general"),
});

function buildLeadsRouter({ supabase }) {
  const router = express.Router();

  router.post("/", async (req, res) => {
    const parsed = leadSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues });
    }

    if (!supabase) {
      return res.status(503).json({
        error:
          "Supabase is not configured. Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in backend/.env.",
      });
    }

    const { data, error } = await supabase
      .from("leads")
      .insert([
        {
          name: parsed.data.name,
          email: parsed.data.email,
          message: parsed.data.message,
          inquiry_type: parsed.data.inquiryType,
        },
      ])
      .select("id, created_at")
      .single();

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    return res.status(201).json({ ok: true, lead: data });
  });

  return router;
}

module.exports = { buildLeadsRouter };
