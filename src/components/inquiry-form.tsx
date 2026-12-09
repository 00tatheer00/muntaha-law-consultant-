"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitInquiry } from "@/app/actions";
import { initialInquiryState, inquirySubjects, type InquiryField, type InquiryState } from "@/lib/inquiry";
import { firm, whatsappLink } from "@/lib/site";
import { ArrowRight, Check, WhatsApp } from "./icons";

/** On plain file hosting (no server) the inquiry is handed to WhatsApp instead of being stored. */
const staticSite = process.env.NEXT_PUBLIC_STATIC_SITE === "1";

async function sendViaWhatsApp(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  const get = (k: string) => String(formData.get(k) ?? "").trim();
  const values = { name: get("name"), email: get("email"), phone: get("phone"), subject: get("subject"), message: get("message") };
  const fieldErrors: InquiryState["fieldErrors"] = {};
  if (values.name.length < 2) fieldErrors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) fieldErrors.email = "Please enter a valid email address.";
  if (!values.subject) fieldErrors.subject = "Please choose a practice area.";
  if (values.message.length < 10) fieldErrors.message = "Please describe your matter in a few words.";
  if (Object.keys(fieldErrors).length) {
    return { status: "error", message: "Please correct the highlighted fields.", fieldErrors, values };
  }
  const text = [
    `New inquiry from the website`,
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    values.phone ? `Phone: ${values.phone}` : "",
    `Practice area: ${values.subject}`,
    ``,
    values.message,
  ]
    .filter((l, i, a) => l !== "" || a[i - 1] !== "")
    .join("\n");
  const url = whatsappLink(text);
  // A popup blocker may stop the new tab; then go to WhatsApp in this tab instead.
  const tab = window.open(url, "_blank");
  if (!tab) window.location.href = url;
  else tab.opener = null;
  return {
    status: "success",
    message: "WhatsApp has opened with your message ready. Press send there and our team will reply shortly.",
  };
}

export function InquiryForm({
  compact = false,
  defaultSubject = "",
  source = "",
}: {
  compact?: boolean;
  defaultSubject?: string;
  source?: string;
}) {
  const [state, action, pending] = useActionState(staticSite ? sendViaWhatsApp : submitInquiry, initialInquiryState);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="flex flex-col items-start gap-5 py-6 outline-none">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-brand-500/15 text-brand-700">
          <Check className="h-7 w-7" />
        </span>
        <h3 className="font-serif text-3xl text-ink-900">Inquiry received</h3>
        <p className="max-w-md leading-relaxed text-stone-text">
          {state.message ?? "Thank you. Our team will respond within one business day."}
        </p>
        <p className="text-sm text-stone-text">
          Urgent? Message us on{" "}
          <a className="font-semibold text-brand-700 underline-offset-4 hover:underline" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          .
        </p>
      </div>
    );
  }

  const err = (f: InquiryField) => state.fieldErrors?.[f];
  const val = (f: InquiryField, fallback = "") => state.values?.[f] ?? fallback;
  const id = compact ? "q" : "c";
  // Re-mount inputs with the returned values after a failed submit (React resets forms after actions).
  const formKey = JSON.stringify(state.values ?? {});

  const field = (f: InquiryField, label: string, input: React.ReactNode) => (
    <div>
      <label htmlFor={`${id}-${f}`} className="label">{label}</label>
      {input}
      {err(f) ? <p id={`${id}-${f}-err`} className="mt-2 text-sm text-red-700">{err(f)}</p> : null}
    </div>
  );
  const aria = (f: InquiryField) => ({
    "aria-invalid": err(f) ? true : undefined,
    "aria-describedby": err(f) ? `${id}-${f}-err` : undefined,
    className: `field ${err(f) ? "!border-red-600/60" : ""}`,
  });

  return (
    <form key={formKey} action={action} noValidate className="space-y-5">
      <input type="hidden" name="source" value={source} />
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className={`grid gap-5 ${compact ? "" : "sm:grid-cols-2"}`}>
        {field("name", "Full name *", <input id={`${id}-name`} name="name" autoComplete="name" required defaultValue={val("name")} placeholder="Your name" {...aria("name")} />)}
        {field("email", "Email *", <input id={`${id}-email`} name="email" type="email" autoComplete="email" required defaultValue={val("email")} placeholder="you@company.com" {...aria("email")} />)}
      </div>
      <div className={`grid gap-5 ${compact ? "" : "sm:grid-cols-2"}`}>
        {field("phone", "Phone / WhatsApp", <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" defaultValue={val("phone")} placeholder="+92 300 0000000" {...aria("phone")} />)}
        {field(
          "subject",
          "Practice area *",
          <select id={`${id}-subject`} name="subject" required defaultValue={val("subject", defaultSubject)} {...aria("subject")}>
            <option value="" disabled>Select an area</option>
            {inquirySubjects.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>,
        )}
      </div>
      {field(
        "message",
        "Your matter *",
        <textarea id={`${id}-message`} name="message" required rows={compact ? 4 : 6} defaultValue={val("message")} placeholder="Briefly describe your matter, the authority involved and any deadlines…" {...aria("message")} />,
      )}

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
        {state.status === "error" && state.message ? (
          <div className="rounded-xl border border-red-700/20 bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-800">
            {state.message}
            {!state.fieldErrors ? (
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="mt-3 flex w-fit items-center gap-2 font-semibold text-red-900 underline underline-offset-4">
                <WhatsApp className="h-4 w-4" /> WhatsApp {firm.whatsapp}
              </a>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className={`flex flex-col gap-4 pt-1 ${compact ? "" : "sm:flex-row sm:items-center sm:justify-between"}`}>
        <p className="text-xs leading-relaxed text-stone-text">Your inquiry is confidential and read only by the firm.</p>
        <button type="submit" disabled={pending} className={`btn-ink shrink-0 disabled:cursor-wait disabled:opacity-70 ${compact ? "w-full" : ""}`}>
          {pending ? "Sending…" : staticSite ? "Send via WhatsApp" : compact ? "Send Inquiry" : "Send Message"}
          {!pending ? <ArrowRight className="h-4 w-4" /> : null}
        </button>
      </div>
    </form>
  );
}
