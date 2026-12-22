"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { advisoryContact, briefMandateTypes, briefRoles } from "@/lib/advisory-facts";
import { trackEvent } from "@/lib/analytics";

// Endpoint and field names match existing records.
const DOMAIN = "hacocoadvisory.com";
const LEAD_TAG = "ADV-LEAD";

const emptyValues = {
  name: "",
  email: "",
  phone: "",
  location: "",
  role: "",
  mandateType: "",
  notes: "",
  company: "",
  asset: "",
};

type FieldName = keyof typeof emptyValues;
type Values = Record<FieldName, string>;
type Errors = Partial<Record<FieldName, string>>;

function validate(values: Values): Errors {
  const errors: Errors = {};

  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!values.email.trim()) {
    errors.email = "Enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a full email address, like name@example.com.";
  }
  if (!values.role) errors.role = "Choose the option closest to you.";
  if (!values.mandateType) errors.mandateType = "Choose what you need help with.";
  if (!values.notes.trim()) errors.notes = "Tell us in a line or two what you want to do.";

  return errors;
}

export function BriefForm({ mandateType = "" }: { mandateType?: string }) {
  const [values, setValues] = useState<Values>({ ...emptyValues, mandateType });
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const sending = useRef(false);
  const sentMessage = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (status === "sent") sentMessage.current?.focus();
  }, [status]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;

    const found = validate(values);
    const firstInvalid = (Object.keys(emptyValues) as FieldName[]).find((name) => found[name]);
    setErrors(found);

    if (firstInvalid) {
      event.currentTarget
        .querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
      return;
    }

    sending.current = true;
    setStatus("sending");
    trackEvent("form_submit", { domain: DOMAIN, leadTag: LEAD_TAG });

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          domain: DOMAIN,
          companyWebsite,
          leadTag: LEAD_TAG,
          ...values,
          email: values.email.trim(),
        }),
      });
      const result = (await response.json()) as { ok: boolean };

      if (!response.ok || !result.ok) throw new Error("Brief not accepted");

      setStatus("sent");
      trackEvent("conversion", { domain: DOMAIN, leadTag: LEAD_TAG });
    } catch {
      setStatus("failed");
    } finally {
      sending.current = false;
    }
  }

  if (status === "sent") {
    return (
      <p className="form-status" ref={sentMessage} role="status" tabIndex={-1}>
        Thank you. Your brief has reached us and a director will reply by email.
      </p>
    );
  }

  function field(name: FieldName, label: string, control: ControlOptions = {}) {
    return (
      <Field
        {...control}
        error={errors[name]}
        label={label}
        name={name}
        onChange={(value) => {
          setValues((current) => ({ ...current, [name]: value }));
          setErrors((current) => ({ ...current, [name]: undefined }));
        }}
        value={values[name]}
      />
    );
  }

  return (
    <form className="fields" method="post" noValidate onSubmit={onSubmit}>
      <label aria-hidden="true" className="honeypot">
        Company website
        <input
          autoComplete="off"
          name="companyWebsite"
          onChange={(event) => setCompanyWebsite(event.target.value)}
          tabIndex={-1}
          value={companyWebsite}
        />
      </label>

      {field("name", "Name", { required: true, autoComplete: "name" })}
      {field("email", "Email", { required: true, type: "email", autoComplete: "email" })}
      {field("phone", "Phone (optional)", { type: "tel", autoComplete: "tel" })}
      {field("location", "City or location (optional)")}
      {field("role", "You are", { required: true, options: briefRoles })}
      {field("mandateType", "You need help with", { required: true, options: briefMandateTypes })}
      {field("notes", "What are you trying to do?", { required: true, multiline: true })}

      <details className="optional wide">
        <summary>Add details (optional)</summary>
        <div className="fields">
          {field("company", "Company", { autoComplete: "organization" })}
          {field("asset", "Asset or project")}
        </div>
      </details>

      {status === "failed" ? (
        <p className="form-error wide" role="alert">
          Your brief was not sent. Please try again, or email{" "}
          <a href={`mailto:${advisoryContact.email}`}>{advisoryContact.email}</a>.
        </p>
      ) : null}

      <div className="wide">
        <button className="button" disabled={status === "sending"} type="submit">
          {status === "sending" ? "Sending" : "Send brief"}
        </button>
      </div>
      <p className="consent wide">
        By sending this you agree that Hacoco may contact you about it. See our{" "}
        <Link href="/privacy">privacy policy</Link>.
      </p>
    </form>
  );
}

type ControlOptions = {
  autoComplete?: string;
  multiline?: boolean;
  options?: string[];
  required?: boolean;
  type?: "text" | "email" | "tel";
};

type FieldProps = ControlOptions & {
  error?: string;
  label: string;
  name: FieldName;
  onChange: (value: string) => void;
  value: string;
};

function Field({
  autoComplete = "off",
  error,
  label,
  multiline,
  name,
  onChange,
  options,
  required,
  type = "text",
  value,
}: FieldProps) {
  const id = `brief-${name}`;
  const shared = {
    "aria-describedby": error ? `${id}-error` : undefined,
    "aria-invalid": error ? true : undefined,
    id,
    name,
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    ) => onChange(event.target.value),
    required,
    value,
  };

  return (
    <div className={multiline ? "field wide" : "field"}>
      <label htmlFor={id}>{label}</label>
      {options ? (
        <select {...shared}>
          <option value="">Choose one</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : multiline ? (
        <textarea {...shared} maxLength={2000} rows={4} />
      ) : (
        <input {...shared} autoComplete={autoComplete} maxLength={200} type={type} />
      )}
      {error ? (
        <p className="field-error" id={`${id}-error`}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
