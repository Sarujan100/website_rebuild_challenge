const required = ["SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY"];

function getEnv() {
  const missing = required.filter((key) => !process.env[key]);
  const configuredOrigins = process.env.FRONTEND_URLS
    ? process.env.FRONTEND_URLS.split(",").map((item) => item.trim()).filter(Boolean)
    : [];

  const defaultOrigins = [process.env.FRONTEND_URL || "http://localhost:3000", "http://localhost:3001"];
  const allowedOrigins = Array.from(new Set([...configuredOrigins, ...defaultOrigins]));

  return {
    port: process.env.PORT || "4000",
    supabaseUrl: process.env.SUPABASE_URL || "",
    supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || "",
    frontendUrl: process.env.FRONTEND_URL || "http://localhost:3000",
    allowedOrigins,
    hasSupabaseCredentials: missing.length === 0,
    missingEnvKeys: missing,
  };
}

module.exports = { getEnv };
