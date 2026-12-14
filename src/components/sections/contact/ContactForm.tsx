"use client";

import { startTransition, useActionState, useEffect, useRef, type FormEvent } from "react";
import type { ServiceLink } from "@/components/layout/types";
import { submitContact } from "@/lib/contact-action";
import type { Dictionary } from "@/i18n/dictionaries";
import Recaptcha from "./Recaptcha";

type ContactFormProps = { labels: Dictionary["form"]; services: ServiceLink[] };

const fieldClass =
  "mb-[15px] w-full rounded-[10px] border border-white/12 bg-white/6 p-3.5 text-white outline-none placeholder:text-white/60 focus:border-aqua md:p-4";

export default function ContactForm({ labels, services }: ContactFormProps) {
  const [status, formAction, pending] = useActionState(submitContact, "idle");
  const form = useRef<HTMLFormElement>(null);

  // se envía a mano para que React no vacíe el form si el envío falla
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => formAction(data));
  };

  useEffect(() => {
    if (status === "success") form.current?.reset();
  }, [status]);

  return (
    <form
      ref={form}
      onSubmit={handleSubmit}
      className="self-start rounded-[17px] border border-white/7 bg-night-2 p-[22px] md:min-h-[590px] md:rounded-[22px] md:p-10"
    >
      <h3 className="mb-2 text-[21px] md:text-[22px]">{labels.title}</h3>
      <p className="mb-[22px] text-[#8ea2ac] md:mb-7">{labels.subtitle}</p>

      {/* honeypot: oculto para personas y lectores de pantalla, visible para bots */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div className="grid md:grid-cols-2 md:gap-[15px]">
        <input name="name" placeholder={labels.name} aria-label={labels.name} required minLength={2} maxLength={100} className={fieldClass} />
        <input name="email" type="email" placeholder={labels.email} aria-label={labels.email} required maxLength={200} className={fieldClass} />
      </div>
      <div className="grid md:grid-cols-2 md:gap-[15px]">
        <input name="phone" type="tel" placeholder={labels.phone} aria-label={labels.phone} maxLength={40} className={fieldClass} />
        <input name="company" placeholder={labels.company} aria-label={labels.company} maxLength={100} className={fieldClass} />
      </div>
      <select name="service" defaultValue="" aria-label={labels.service} className={fieldClass}>
        <option value="" disabled>
          {labels.service}
        </option>
        {services.map(({ slug, title }) => (
          <option key={slug} value={title} className="text-night">
            {title}
          </option>
        ))}
        <option value={labels.otherService} className="text-night">
          {labels.otherService}
        </option>
      </select>
      <textarea
        name="message"
        placeholder={labels.message}
        aria-label={labels.message}
        required
        minLength={10}
        maxLength={5000}
        className={`${fieldClass} h-40 resize-none`}
      />

      <Recaptcha resetKey={pending} />

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-[10px] bg-aqua p-[15px] font-bold text-night hover:bg-aqua-dark disabled:opacity-60"
      >
        {pending ? labels.sending : labels.submit}
      </button>

      <p role="status" className={`mt-4 text-sm ${status === "success" ? "text-aqua" : "text-[#ff9b8a]"}`}>
        {status !== "idle" && labels.status[status]}
      </p>
    </form>
  );
}
