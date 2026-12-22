"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { trackEvent } from "@/lib/analytics";
import type { LeadField } from "@/lib/site-config";

const autocomplete: Record<string, string> = { name: "name", email: "email", phone: "tel" };

type Props = {
  fields: LeadField[];
  domain: string;
  leadTag: string;
  thanks: string;
  email: string;
  /** Property names by address, so a link from a property page names it here. */
  properties: Record<string, string>;
};

export function EnquiryFromAddress(props: Props) {
  const slug = useSearchParams().get("listing") ?? "";
  return <Enquiry {...props} property={Object.hasOwn(props.properties, slug) ? props.properties[slug] : undefined} />;
}

export function Enquiry({
  fields,
  domain,
  leadTag,
  thanks,
  email,
  property,
}: Props & { property?: string }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "sent") heading.current?.focus();
  }, [status]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setError("");
    trackEvent("form_submit", { domain, leadTag });

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          domain,
          companyWebsite,
          leadTag,
          ...(property ? { property } : {}),
          ...Object.fromEntries(fields.map(({ name }) => [name, values[name] ?? ""])),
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
      trackEvent("conversion", { domain, leadTag });
    } catch {
      setStatus("idle");
      setError("We could not send this. Please check your connection, or email us.");
    }
  }

  if (status === "sent") {
    return (
      <div className="thanks" role="status">
        <h2 ref={heading} tabIndex={-1}>
          Thank you. We have it.
        </h2>
        <p>{thanks}</p>
        <p>
          <Link href="/market-intelligence">Read our guides while you wait</Link>
        </p>
      </div>
    );
  }

  return (
    <form className="enquiry" onSubmit={onSubmit}>
      {property ? (
        <p className="about-property">
          About: <b>{property}</b>
        </p>
      ) : null}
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
      {fields.map((field) => (
        <Field
          field={field}
          key={field.name}
          onChange={(value) => setValues((current) => ({ ...current, [field.name]: value }))}
          value={values[field.name] ?? ""}
        />
      ))}
      {error ? (
        <p className="form-error" role="alert">
          {error} <a href={`mailto:${email}`}>{email}</a>
        </p>
      ) : null}
      <button className="button" disabled={status === "sending"} type="submit">
        {status === "sending" ? "Sending" : "Send"}
      </button>
      <p className="note">
        We use your details to answer this enquiry. <Link href="/privacy">Privacy policy</Link>
      </p>
    </form>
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
