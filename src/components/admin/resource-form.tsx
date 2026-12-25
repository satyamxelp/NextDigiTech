"use client";

import { Loader2, Plus, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { getResource, resourceSchema, type FieldDef } from "@/lib/admin/resources";
import { fieldErrors } from "@/lib/validation/contact";
import { adminRequest } from "./request";

type Values = Record<string, unknown>;
type Pair = Record<string, string>;

// Form state keeps what the person typed; conversion happens once, on save.
function toFormValue(field: FieldDef, value: unknown): unknown {
  if (field.type === "boolean") return Boolean(value);
  if (field.type === "list") return Array.isArray(value) ? value.join("\n") : "";
  if (field.type === "pairs") return Array.isArray(value) ? value : [];
  return value === undefined || value === null ? "" : String(value);
}

function fromFormValue(field: FieldDef, value: unknown): unknown {
  if (field.type === "number") return String(value).trim() === "" ? undefined : Number(value);
  if (field.type === "list") return String(value).split("\n").map((line) => line.trim()).filter(Boolean);
  return value;
}

function PairsInput({ field, value, onChange }: { field: Extract<FieldDef, { type: "pairs" }>; value: Pair[]; onChange: (next: Pair[]) => void }) {
  const [first, second] = field.keys;
  const update = (index: number, key: string, text: string) => onChange(value.map((row, i) => (i === index ? { ...row, [key]: text } : row)));
  return (
    <div className="space-y-3">
      {value.map((row, index) => (
        <div key={index} className="flex flex-col gap-2 sm:flex-row">
          <input aria-label={`${first.label}, row ${index + 1}`} placeholder={first.label} className="field sm:!w-56" value={row[first.name] ?? ""} onChange={(e) => update(index, first.name, e.target.value)} />
          <input aria-label={`${second.label}, row ${index + 1}`} placeholder={second.label} className="field" value={row[second.name] ?? ""} onChange={(e) => update(index, second.name, e.target.value)} />
          <Button variant="ghost" size="sm" aria-label={`Remove row ${index + 1}`} onClick={() => onChange(value.filter((_, i) => i !== index))}>
            <X className="size-4" aria-hidden />
          </Button>
        </div>
      ))}
      <Button variant="secondary" size="sm" onClick={() => onChange([...value, { [first.name]: "", [second.name]: "" }])}>
        <Plus className="size-4" aria-hidden /> Add row
      </Button>
    </div>
  );
}

export function ResourceForm({ resourceKey, record }: { resourceKey: string; record?: Values & { id?: string } }) {
  const resource = getResource(resourceKey)!;
  const router = useRouter();
  const source: Values = record ?? resource.defaults;
  const [values, setValues] = useState<Values>(() =>
    Object.fromEntries(resource.fields.map((field) => [field.name, toFormValue(field, source[field.name])])),
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const set = (name: string, value: unknown) => setValues((current) => ({ ...current, [name]: value }));

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setMessage(null);
    const payload = Object.fromEntries(resource.fields.map((field) => [field.name, fromFormValue(field, values[field.name])]));
    const parsed = resourceSchema(resource).safeParse(payload);
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      return setMessage({ ok: false, text: "Please check the highlighted fields." });
    }
    setErrors({});
    setBusy(true);
    const result = record?.id
      ? await adminRequest(`/api/admin/${resource.key}/${record.id}`, "PUT", parsed.data)
      : await adminRequest(`/api/admin/${resource.key}`, "POST", parsed.data);
    setBusy(false);
    if (!result.ok) {
      setErrors(result.fields ?? {});
      return setMessage({ ok: false, text: result.error ?? "Could not save." });
    }
    if (record?.id) {
      setMessage({ ok: true, text: "Saved." });
      router.refresh();
    } else {
      router.push(`/admin/${resource.key}`);
      router.refresh();
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      {resource.fields.map((field) => {
        const id = `f-${field.name}`;
        const error = errors[field.name];
        const common = { id, name: field.name, "aria-invalid": Boolean(error), "aria-describedby": error ? `${id}-error` : undefined };
        const value = values[field.name];
        return (
          <div key={field.name} className={field.wide ? "sm:col-span-2" : ""}>
            {field.type === "boolean" ? (
              <label className="flex items-center gap-3 py-2 text-sm text-slate-200">
                <input {...common} type="checkbox" className="size-4 accent-brand-500" checked={value as boolean} onChange={(e) => set(field.name, e.target.checked)} />
                {field.label}
              </label>
            ) : field.type === "pairs" ? (
              <fieldset>
                <legend className="mb-2 text-sm text-slate-300">{field.label}</legend>
                <PairsInput field={field} value={value as Pair[]} onChange={(next) => set(field.name, next)} />
              </fieldset>
            ) : (
              <>
                <label htmlFor={id} className="mb-1.5 block text-sm text-slate-300">
                  {field.label}
                  {field.required && <span className="text-brand-300" aria-hidden> *</span>}
                </label>
                {field.type === "textarea" || field.type === "markdown" || field.type === "list" ? (
                  <textarea {...common} className={`field resize-y ${field.type === "markdown" ? "min-h-80 font-mono !text-sm" : "min-h-28"}`} value={value as string} onChange={(e) => set(field.name, e.target.value)} />
                ) : field.type === "select" ? (
                  <select {...common} className="field" value={value as string} onChange={(e) => set(field.name, e.target.value)}>
                    {field.options.map((option) => <option key={option} value={option}>{option.replaceAll("_", " ")}</option>)}
                  </select>
                ) : (
                  <input {...common} className="field" type={field.type === "number" ? "number" : field.type === "date" ? "date" : field.type === "email" ? "email" : "text"} min={field.type === "number" ? 0 : undefined} value={value as string} onChange={(e) => set(field.name, e.target.value)} />
                )}
              </>
            )}
            {field.help && <p className="mt-1.5 text-xs text-slate-500">{field.help}</p>}
            {error && <p id={`${id}-error`} className="mt-1.5 text-xs text-red-300">{error}</p>}
          </div>
        );
      })}
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <Button type="submit" disabled={busy}>
          {busy && <Loader2 className="size-4 animate-spin" aria-hidden />}
          {record?.id ? "Save changes" : `Create ${resource.singular}`}
        </Button>
        {message && <p role={message.ok ? "status" : "alert"} className={`text-sm ${message.ok ? "text-emerald-300" : "text-red-300"}`}>{message.text}</p>}
      </div>
    </form>
  );
}
