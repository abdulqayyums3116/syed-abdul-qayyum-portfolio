"use client";

import { useActionState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { sendContactMessage } from "@/lib/contact/actions";
import type { ContactField, ContactState } from "@/lib/contact/schema";
import { buttonClasses } from "@/components/ui/ButtonLink";
import { cn } from "@/lib/cn";

const initial: ContactState = { status: "idle" };

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContactMessage, initial);

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl bg-signal-wash p-8 ring-1 ring-inset ring-signal/20"
      >
        <CheckCircle2 className="h-7 w-7 text-signal" aria-hidden />
        <p className="mt-4 font-display text-xl font-semibold">Message sent</p>
        <p className="mt-2 text-slate">
          Thanks for writing. I&apos;ll reply to the email address you gave.
        </p>
      </div>
    );
  }

  const errors = state.status === "error" ? (state.fieldErrors ?? {}) : {};
  const values = state.status === "error" ? (state.values ?? {}) : {};

  return (
    <form action={action} noValidate className="space-y-5">
      {state.status === "error" && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 px-4 py-3 text-[0.95rem] text-red-800 ring-1 ring-inset ring-red-200"
        >
          {state.message}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          name="name"
          label="Your name"
          autoComplete="name"
          error={errors.name}
          defaultValue={values.name}
        />
        <Field
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email}
          defaultValue={values.email}
        />
      </div>
      <Field
        name="subject"
        label="Subject"
        error={errors.subject}
        defaultValue={values.subject}
      />
      <Field
        name="message"
        label="Message"
        multiline
        error={errors.message}
        defaultValue={values.message}
      />

      {/* Honeypot for bots, hidden from people and screen readers. */}
      <div
        aria-hidden
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        {/* Spam trap. Its name and label are deliberately ones that browser autofill does not recognise,
            so a real visitor's autofill can never fill it and get their message silently dropped. */}
        <label>
          Leave this field empty
          <input
            type="text"
            name="hp_x7q"
            tabIndex={-1}
            autoComplete="off"
            data-lpignore="true"
            data-1p-ignore
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={pending}
        className={buttonClasses(
          "primary",
          "w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto",
        )}
      >
        {pending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
        {pending ? "Sending" : "Send message"}
      </button>
    </form>
  );
}

type FieldProps = {
  name: ContactField;
  label: string;
  type?: string;
  autoComplete?: string;
  multiline?: boolean;
  error?: string;
  defaultValue?: string;
};

function Field({
  name,
  label,
  type = "text",
  autoComplete,
  multiline,
  error,
  defaultValue,
}: FieldProps) {
  const id = `contact-${name}`;
  const errorId = `${id}-error`;
  const inputClass = cn(
    "mt-2 block w-full rounded-2xl border bg-snow px-4 py-3.5 text-ink placeholder:text-slate-soft transition-colors focus:border-cobalt focus:bg-paper focus:outline-none focus:ring-4 focus:ring-cobalt/15",
    error ? "border-red-400" : "border-line",
  );
  const shared = {
    id,
    name,
    defaultValue,
    required: true,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    className: inputClass,
  };

  return (
    <div>
      <label htmlFor={id} className="text-[0.92rem] font-semibold">
        {label}
      </label>
      {multiline ? (
        <textarea {...shared} rows={6} />
      ) : (
        <input {...shared} type={type} autoComplete={autoComplete} />
      )}
      {error && (
        <p id={errorId} className="mt-1.5 text-[0.88rem] text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
