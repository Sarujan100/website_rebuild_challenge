"use client";

import { FormEvent, useState } from "react";

import { createLead } from "@/lib/api";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "ok" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus("submitting");
    setError("");

    try {
      await createLead({
        name: String(formData.get("name") || ""),
        email: String(formData.get("email") || ""),
        inquiryType: String(formData.get("inquiryType") || "general") as
          | "consulting"
          | "software"
          | "training"
          | "general",
        message: String(formData.get("message") || ""),
      });
      form.reset();
      setStatus("ok");
    } catch (err) {
      setStatus("error");
      if (err instanceof Error && err.message) {
        setError(err.message);
      } else {
        setError("Could not send your request. Please try again.");
      }
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-lg border border-slate-200 bg-white p-6">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-1 text-sm text-slate-700">
          Name
          <input name="name" required className="rounded-md border border-slate-300 px-3 py-2" />
        </label>
        <label className="grid gap-1 text-sm text-slate-700">
          Email
          <input name="email" type="email" required className="rounded-md border border-slate-300 px-3 py-2" />
        </label>
      </div>

      <label className="grid gap-1 text-sm text-slate-700">
        Request Type
        <select name="inquiryType" defaultValue="general" className="rounded-md border border-slate-300 px-3 py-2">
          <option value="general">General</option>
          <option value="consulting">Consulting</option>
          <option value="software">Software</option>
          <option value="training">Training</option>
        </select>
      </label>

      <label className="grid gap-1 text-sm text-slate-700">
        Message
        <textarea name="message" required rows={6} className="rounded-md border border-slate-300 px-3 py-2" />
      </label>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700 disabled:opacity-60"
      >
        {status === "submitting" ? "Sending..." : "Send message"}
      </button>

      {status === "ok" ? <p className="text-sm text-emerald-700">Message sent successfully.</p> : null}
      {status === "error" ? <p className="text-sm text-rose-700">{error}</p> : null}
    </form>
  );
}
