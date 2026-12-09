"use server";

import { headers } from "next/headers";
import { firm } from "@/lib/site";
import { inquirySubjects, type InquiryField, type InquiryState } from "@/lib/inquiry";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s-]{7,20}$/;

function read(fd: FormData, key: string) {
  const v = fd.get(key);
  return typeof v === "string" ? v.trim() : "";
}

type Inquiry = {
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  source_page: string | null;
  user_agent: string | null;
};

/** Saves the inquiry in Supabase (table `public.inquiries`). Returns null when not configured. */
async function saveToSupabase(row: Inquiry): Promise<boolean | null> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/inquiries`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(row),
      cache: "no-store",
    });
    if (!res.ok) console.error("[inquiry] Supabase insert failed", res.status, await res.text());
    return res.ok;
  } catch (err) {
    console.error("[inquiry] Supabase insert error", err);
    return false;
  }
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Emails the firm through Resend. Returns null when not configured. */
async function notifyByEmail(row: Inquiry): Promise<boolean | null> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_NOTIFY_EMAIL || firm.email;
  const from = process.env.INQUIRY_FROM_EMAIL;
  if (!key || !from) return null;
  const lines: [string, string][] = [
    ["Name", row.name],
    ["Email", row.email],
    ["Phone", row.phone ?? "—"],
    ["Practice area", row.subject],
    ["Page", row.source_page ?? "—"],
  ];
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: row.email,
        subject: `New inquiry — ${row.subject} — ${row.name}`,
        text: `${lines.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${row.message}`,
        html: `<table>${lines.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join("")}</table><p style="white-space:pre-wrap">${esc(row.message)}</p>`,
      }),
      cache: "no-store",
    });
    if (!res.ok) console.error("[inquiry] Resend failed", res.status, await res.text());
    return res.ok;
  } catch (err) {
    console.error("[inquiry] Resend error", err);
    return false;
  }
}

export async function submitInquiry(_prev: InquiryState, fd: FormData): Promise<InquiryState> {
  const values = {
    name: read(fd, "name"),
    email: read(fd, "email"),
    phone: read(fd, "phone"),
    subject: read(fd, "subject"),
    message: read(fd, "message"),
  };

  // Honeypot: real visitors never see or fill this field.
  if (read(fd, "website")) return { status: "success" };

  const fieldErrors: Partial<Record<InquiryField, string>> = {};
  if (values.name.length < 2) fieldErrors.name = "Please enter your full name.";
  else if (values.name.length > 120) fieldErrors.name = "Name is too long.";
  if (!EMAIL_RE.test(values.email) || values.email.length > 200) fieldErrors.email = "Please enter a valid email address.";
  if (values.phone && !PHONE_RE.test(values.phone)) fieldErrors.phone = "Please enter a valid phone number.";
  if (!inquirySubjects.includes(values.subject as (typeof inquirySubjects)[number])) fieldErrors.subject = "Please choose a practice area.";
  if (values.message.length < 10) fieldErrors.message = "Please describe your matter in a few words (at least 10 characters).";
  else if (values.message.length > 5000) fieldErrors.message = "Please keep your message under 5,000 characters.";

  if (Object.keys(fieldErrors).length) {
    return { status: "error", message: "Please correct the highlighted fields.", fieldErrors, values };
  }

  const h = await headers();
  const row: Inquiry = {
    name: values.name,
    email: values.email,
    phone: values.phone || null,
    subject: values.subject,
    message: values.message,
    source_page: read(fd, "source").slice(0, 200) || null,
    user_agent: h.get("user-agent")?.slice(0, 300) ?? null,
  };

  const [saved, emailed] = await Promise.all([saveToSupabase(row), notifyByEmail(row)]);

  if (saved || emailed) {
    return { status: "success", message: "Thank you. Your inquiry has been received and our team will respond within one business day." };
  }

  if (saved === null && emailed === null) {
    console.error("[inquiry] No delivery channel configured. Set SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY and/or RESEND_API_KEY + INQUIRY_FROM_EMAIL.");
  }
  return {
    status: "error",
    message: `We couldn't send your message just now. Please reach us directly on WhatsApp at ${firm.whatsapp} or by email at ${firm.email}.`,
    values,
  };
}
