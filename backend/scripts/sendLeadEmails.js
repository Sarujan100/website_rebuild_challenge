const dotenv = require("dotenv");
const nodemailer = require("nodemailer");

const { getEnv } = require("../src/config/env");
const { createSupabaseClient } = require("../src/lib/supabase");

dotenv.config();

function renderTemplate(template, lead) {
  return template
    .replaceAll("{name}", lead.name || "there")
    .replaceAll("{email}", lead.email || "")
    .replaceAll("{inquiryType}", lead.inquiry_type || "general");
}

function buildTransporter() {
  const requiredSmtp = ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASS", "SMTP_FROM"];
  const missing = requiredSmtp.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    throw new Error(`Missing SMTP env keys: ${missing.join(", ")}`);
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

async function fetchLeads(supabase) {
  const { data, error } = await supabase
    .from("leads")
    .select("id, name, email, inquiry_type, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Failed to fetch leads: ${error.message}`);
  }

  return data || [];
}

async function sendEmails() {
  const env = getEnv();
  const supabase = createSupabaseClient(env);

  if (!supabase) {
    throw new Error("Supabase is not configured. Check SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.");
  }

  const subjectTemplate = process.env.BULK_EMAIL_SUBJECT || "EMC4U Follow-up";
  const messageTemplate = process.env.BULK_EMAIL_MESSAGE || "Hello {name},\n\nThank you for contacting EMC4U.";
  const dryRun = process.argv.includes("--dry-run");

  const leads = await fetchLeads(supabase);

  if (leads.length === 0) {
    console.log("No leads found. Nothing to send.");
    return;
  }

  const transporter = dryRun ? null : buildTransporter();

  if (transporter) {
    await transporter.verify();
  }

  let successCount = 0;
  let failCount = 0;

  for (const lead of leads) {
    const subject = renderTemplate(subjectTemplate, lead);
    const text = renderTemplate(messageTemplate, lead);

    if (dryRun) {
      console.log(`[DRY RUN] Would send to ${lead.email} | subject: ${subject}`);
      successCount += 1;
      continue;
    }

    try {
      await transporter.sendMail({
        from: process.env.SMTP_FROM,
        to: lead.email,
        subject,
        text,
      });

      console.log(`Sent to ${lead.email}`);
      successCount += 1;
    } catch (error) {
      console.error(`Failed to send to ${lead.email}: ${error.message}`);
      failCount += 1;
    }
  }

  console.log(`Done. Success: ${successCount}, Failed: ${failCount}, Total Leads: ${leads.length}`);
}

sendEmails().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
