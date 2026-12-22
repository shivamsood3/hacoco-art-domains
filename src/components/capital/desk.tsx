"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { trackEvent } from "@/lib/analytics";
import { capitalFormCopy, type CapitalFormKind } from "@/lib/capital-content";
import type { LeadField } from "@/lib/site-config";

const domain = "www.hacococapital.com";
const leadTag = "CAP-LEAD";

const kindByRoute: Record<string, CapitalFormKind> = {
  capital: "deploy",
  transaction: "transaction",
  memorandum: "memorandum",
};

const autocomplete: Record<string, string> = {
  name: "name",
  email: "email",
  phone: "tel",
  organisation: "organization",
  companyOrFamilyOffice: "organization",
};

/** Reads the chosen side from the address, so each side has its own link. */
export function DeskFromAddress() {
  return <Desk kind={kindByRoute[useSearchParams().get("route") ?? ""] ?? "deploy"} />;
}

export function Desk({ kind }: { kind: CapitalFormKind }) {
  const copy = capitalFormCopy[kind];
  const [values, setValues] = useState<Record<string, string>>({});
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const thanks = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "sent") thanks.current?.focus();
  }, [status]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setError("");
    trackEvent("form_submit", { domain, leadTag, leadType: kind });

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          domain,
          companyWebsite,
          leadTag,
          leadType: kind,
          sourcePage: window.location.pathname,
          // Answers are shared between the forms; send only this form's fields.
          ...Object.fromEntries(copy.fields.map(({ name }) => [name, values[name] ?? ""])),
        }),
      });
      const result = (await response.json()) as { ok: boolean; message?: string };

      if (!response.ok || !result.ok) {
        setStatus("idle");
        setError(result.message || "We could not send this. Please try again or email us.");
        return;
      }

      setStatus("sent");
      setValues({});
      trackEvent("conversion", { domain, leadTag, leadType: kind });
    } catch {
      setStatus("idle");
      setError("We could not send this. Please check your connection, or email us.");
    }
  }

  const choose = (route: string, chosen: CapitalFormKind, title: string, note: string) => (
    <Link
      aria-current={kind === chosen ? "true" : undefined}
      href={`/private-desk?route=${route}`}
      onClick={() => setStatus("idle")}
      replace
      scroll={false}
    >
      <span>{title}</span>
      <small>{kind === chosen ? "Selected. The form is below." : note}</small>
    </Link>
  );

  return (
    <>
      <nav aria-label="Which side are you on?" className="start start--choice">
        {choose("capital", "deploy", "I have capital", "Tell us what you want to own")}
        {choose("transaction", "transaction", "I have a property", "Tell us what you want to do with it")}
      </nav>

      <section className={`desk desk--${kind}`} id="brief">
        <div>
          <h2>{copy.title}</h2>
          <p className="lead">{copy.description}</p>
          <p>
            Please do not send confidential papers through this form. If you would rather write, email{" "}
            <a href="mailto:advisory@hacococapital.com">advisory@hacococapital.com</a>
          </p>
          <p>
            {kind === "memorandum" ? (
              <Link href="/private-desk?route=capital" replace scroll={false}>
                Send a new brief instead
              </Link>
            ) : (
              <Link href="/private-desk?route=memorandum" replace scroll={false}>
                Already discussing a deal with us? Ask for its papers
              </Link>
            )}
          </p>
        </div>

        {status === "sent" ? (
          <div className="thanks" role="status">
            <h3 ref={thanks} tabIndex={-1}>
              Thank you. We have it.
            </h3>
            <p>{copy.success}</p>
          </div>
        ) : (
          <form onSubmit={onSubmit}>
            <label aria-hidden="true" className="visually-hidden">
              Company website
              <input
                autoComplete="off"
                name="companyWebsite"
                onChange={(event) => setCompanyWebsite(event.target.value)}
                tabIndex={-1}
                value={companyWebsite}
              />
            </label>
            {copy.fields.map((field) => (
              <Field
                field={field}
                key={field.name}
                onChange={(value) => setValues((current) => ({ ...current, [field.name]: value }))}
                value={values[field.name] ?? ""}
              />
            ))}
            {error ? (
              <p className="form-error" role="alert">
                {error}
              </p>
            ) : null}
            <button className="button" disabled={status === "sending"} type="submit">
              {status === "sending" ? "Sending" : copy.submitLabel}
            </button>
          </form>
        )}
      </section>
    </>
  );
}

function Field({
  field,
  value,
  onChange,
}: {
  field: LeadField;
  value: string;
  onChange: (value: string) => void;
}) {
  const shared = {
    name: field.name,
    required: field.required,
    value,
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    ) => onChange(event.target.value),
  };

  return (
    <label className={field.type === "textarea" ? "field field--wide" : "field"}>
      <span>
        {field.label}
        {field.required ? null : " (optional)"}
      </span>
      {field.type === "select" ? (
        <select {...shared}>
          <option value="">Choose one</option>
          {field.options?.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : field.type === "textarea" ? (
        <textarea {...shared} maxLength={2000} placeholder={field.placeholder} rows={4} />
      ) : (
        <input
          {...shared}
          autoComplete={autocomplete[field.name] ?? "off"}
          maxLength={300}
          placeholder={field.placeholder}
          type={field.type}
        />
      )}
    </label>
  );
}
