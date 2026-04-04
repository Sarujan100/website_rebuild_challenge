const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const { getEnv } = require("./config/env");
const { createSupabaseClient } = require("./lib/supabase");
const { buildArticlesRouter } = require("./routes/articles");
const { buildPublicationsRouter } = require("./routes/publications");
const { buildLeadsRouter } = require("./routes/leads");

dotenv.config();

const env = getEnv();
const app = express();
const supabase = createSupabaseClient(env);

if (!supabase) {
  // eslint-disable-next-line no-console
  console.error(
    "Missing Supabase credentials. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in backend/.env",
  );
  process.exit(1);
}

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || env.allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error("Origin not allowed by CORS"));
    },
  }),
);
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    supabaseConfigured: env.hasSupabaseCredentials,
    missingEnvKeys: env.missingEnvKeys,
  });
});

app.use(
  "/api/articles",
  buildArticlesRouter({
    supabase,
  }),
);
app.use(
  "/api/publications",
  buildPublicationsRouter({
    supabase,
  }),
);
app.use(
  "/api/leads",
  buildLeadsRouter({
    supabase,
  }),
);

app.use((err, _req, res, _next) => {
  res.status(500).json({ error: err.message || "Unexpected server error" });
});

app.listen(Number(env.port), () => {
  // eslint-disable-next-line no-console
  console.log(`Backend API running on http://localhost:${env.port}`);
});
