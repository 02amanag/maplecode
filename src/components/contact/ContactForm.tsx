"use client";

import { useState, useRef, useEffect, type FormEvent } from "react";
import { ButtonAction } from "@/components/ui/Button";
import { Check } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

interface Fields {
  name: string;
  email: string;
  phone: string;
  company: string;
  budget: string;
  message: string;
}

const empty: Fields = { name: "", email: "", phone: "", company: "", budget: "", message: "" };

const budgets = ["Under $10k", "$10k – $50k", "$50k – $100k", "$100k+", "Not sure yet"];

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

function BudgetDropdown({
  value,
  onChange,
  error,
}: {
  value: string;
  onChange: (v: string) => void;
  error?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex w-full items-center justify-between rounded-xl border bg-paper px-4 py-3 text-left outline-none transition-colors",
          error ? "border-rose" : "border-line-strong",
          open ? "border-accent ring-3 ring-accent/10" : "hover:border-accent/50"
        )}
      >
        <span className={cn("text-sm", value ? "text-ink" : "text-muted")}>
          {value || "Select your budget range"}
        </span>
        <ChevronDown className={cn("h-4 w-4 shrink-0 text-muted transition-transform duration-200", open && "rotate-180")} />
      </button>

      {/* dropdown panel */}
      {open && (
        <div className="absolute left-0 right-0 top-full z-50 mt-1.5 overflow-hidden rounded-xl border border-line bg-surface shadow-[0_20px_48px_-12px_rgba(14,14,16,0.18)]">
          {budgets.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => { onChange(b); setOpen(false); }}
              className={cn(
                "flex w-full items-center justify-between px-4 py-3 text-sm transition-colors",
                value === b
                  ? "bg-accent-soft font-medium text-accent"
                  : "text-ink hover:bg-accent-soft/60 hover:text-accent"
              )}
            >
              {b}
              {value === b && <Check className="h-4 w-4 shrink-0" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [nda, setNda] = useState(false);
  const [sent, setSent] = useState(false);

  function validate(v: Fields) {
    const e: Partial<Fields> = {};
    if (!v.name.trim()) e.name = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Enter a valid email";
    if (!v.message.trim()) e.message = "Tell us a little about your project";
    return e;
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSent(true);
  }

  if (sent) {
    return (
      <div className="flex h-full flex-col items-start justify-center rounded-3xl border border-line bg-surface p-10">
        <div className="bg-brand-gradient grid h-12 w-12 place-items-center rounded-full text-white">
          <Check className="h-6 w-6" />
        </div>
        <h3 className="mt-6 text-2xl font-medium tracking-tight text-ink">Message received.</h3>
        <p className="mt-3 max-w-sm text-ink-soft">
          Thanks, {values.name.split(" ")[0] || "there"}. A Maplecode engineer will be in touch within one business day.
        </p>
        <button
          onClick={() => { setValues(empty); setNda(false); setSent(false); }}
          className="mt-8 link-underline font-mono text-sm text-ink"
        >
          Send another message
        </button>
      </div>
    );
  }

  const inputCls = (name: keyof Fields) =>
    cn(
      "w-full rounded-xl border bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-accent focus:ring-3 focus:ring-accent/10",
      errors[name] ? "border-rose" : "border-line-strong hover:border-accent/50"
    );

  const label = (name: keyof Fields, text: string) => (
    <label htmlFor={name} className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-muted">
      {text}
    </label>
  );

  const set = (name: keyof Fields) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [name]: e.target.value }));

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-line bg-surface p-8 md:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          {label("name", "Your name")}
          <input id="name" value={values.name} onChange={set("name")} className={inputCls("name")} placeholder="Jane Doe" />
          {errors.name && <p className="mt-1.5 text-sm text-rose">{errors.name}</p>}
        </div>
        <div>
          {label("phone", "Phone (optional)")}
          <input id="phone" type="tel" value={values.phone} onChange={set("phone")} className={inputCls("phone")} placeholder="+1 555 000 0000" />
        </div>
        <div>
          {label("email", "Your email")}
          <input id="email" type="email" value={values.email} onChange={set("email")} className={inputCls("email")} placeholder="you@company.com" />
          {errors.email && <p className="mt-1.5 text-sm text-rose">{errors.email}</p>}
        </div>
        <div>
          {label("budget", "Budget idea")}
          <BudgetDropdown
            value={values.budget}
            onChange={(v) => setValues((f) => ({ ...f, budget: v }))}
            error={errors.budget}
          />
        </div>
      </div>

      <div className="mt-5">
        {label("company", "Company (optional)")}
        <input id="company" value={values.company} onChange={set("company")} className={inputCls("company")} placeholder="Company name" />
      </div>

      <div className="mt-5">
        {label("message", "Describe your project")}
        <textarea id="message" rows={5} value={values.message} onChange={set("message")} className={cn(inputCls("message"), "resize-none")} placeholder="What are you trying to build?" />
        {errors.message && <p className="mt-1.5 text-sm text-rose">{errors.message}</p>}
      </div>

      <label className="mt-6 flex cursor-pointer items-center gap-3 text-sm text-ink-soft">
        <span
          onClick={() => setNda((v) => !v)}
          className={cn(
            "grid h-5 w-5 place-items-center rounded-md border transition-colors",
            nda ? "border-accent bg-accent text-white" : "border-line-strong"
          )}
        >
          {nda && <Check className="h-3.5 w-3.5" />}
        </span>
        I&rsquo;d like to protect my idea with an NDA.
      </label>

      <ButtonAction type="submit" size="lg" arrow className="mt-8 w-full sm:w-auto">
        Send message
      </ButtonAction>
    </form>
  );
}
