"use server";

import { headers } from "next/headers";
import { contactSchema, type ContactField, type ContactState } from "./schema";

/**
 * Contact form handler. Runs only on the server, so the webhook address never reaches the browser.
 *
 * Each valid message is sent as JSON to Syed's Make.com custom webhook. MAKE_WEBHOOK_URL overrides it if set.
 * The Make scenario behind it emails Syed straight away. Payload fields: name, email, subject, message,
 * submitted_at (ISO, UTC), submitted_at_pkt (Pakistan time, readable), page, source.
 */
const DEFAULT_WEBHOOK =
  "https://hook.us2.make.com/kn9a85suwl8gymvhkqt9r5zmtufcvfmc";

export async function sendContactMessage(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: real visitors never see or fill this field.
  if (String(formData.get("hp_x7q") ?? "").length > 0) {
    console.warn("[contact] spam trap filled, message not forwarded");
    return { status: "success" };
  }

  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    subject: String(formData.get("subject") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<ContactField, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as ContactField;
      fieldErrors[key] ??= issue.message;
    }
    return {
      status: "error",
      message: "Check the highlighted fields.",
      fieldErrors,
      values: raw,
    };
  }

  if (await isRateLimited()) {
    return {
      status: "error",
      message:
        "Too many messages from this connection. Try again in a few minutes, or email me directly.",
      values: raw,
    };
  }

  const webhook = process.env.MAKE_WEBHOOK_URL || DEFAULT_WEBHOOK;

  const now = new Date();
  const payload = {
    ...parsed.data,
    submitted_at: now.toISOString(),
    submitted_at_pkt: now.toLocaleString("en-GB", {
      timeZone: "Asia/Karachi",
      dateStyle: "medium",
      timeStyle: "short",
    }),
    page: "/contact",
    source: "Portfolio contact form",
  };

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[contact] webhook failed", res.status, await res.text());
      return {
        status: "error",
        message:
          "Your message could not be sent. Please try again, or email me instead.",
        values: raw,
      };
    }
  } catch (err) {
    console.error("[contact] webhook request error", err);
    return {
      status: "error",
      message:
        "Your message could not be sent. Please try again, or email me instead.",
      values: raw,
    };
  }

  console.info("[contact] forwarded to webhook");
  return { status: "success" };
}

/**
 * Light, per-instance limit (5 messages per 10 minutes per IP). Serverless instances do not share
 * memory, so this only slows down casual abuse; the schema limits keep each message small.
 */
const hits = new Map<string, number[]>();
async function isRateLimited() {
  const h = await headers();
  const ip =
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip") ||
    "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}
