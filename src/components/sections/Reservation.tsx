"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { FormField } from "@/components/ui/FormField";
import { ButtonLink } from "@/components/ui/Button";
import { business } from "@/content/site";
import { useT } from "@/components/i18n/I18nProvider";
import { fill } from "@/content/dictionaries";

export function Reservation() {
  const t = useT();

  // El esquema se reconstruye al cambiar de idioma para que los mensajes de
  // error salgan también traducidos.
  const schema = useMemo(
    () =>
      z.object({
        name: z.string().min(2, t.reservation.errors.name),
        phone: z.string().min(7, t.reservation.errors.phone),
        date: z.string().min(1, t.reservation.errors.date),
        time: z.string().min(1, t.reservation.errors.time),
        guests: z
          .number()
          .min(1, t.reservation.errors.guestsMin)
          .max(20, t.reservation.errors.guestsMax),
        notes: z.string().optional(),
      }),
    [t]
  );

  type Values = z.infer<typeof schema>;

  const [submitted, setSubmitted] = useState<Values | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { guests: 2 },
  });

  async function onSubmit(values: Values) {
    // 🔴 PLACEHOLDER: este formulario es solo de frontend. Conéctalo a tu
    // backend real (correo, Supabase, hoja de cálculo, un CRM…) antes de
    // publicar — por ejemplo enviando `values` a una API route en
    // src/app/api/reservations/route.ts.
    await new Promise((r) => setTimeout(r, 700));
    setSubmitted(values);
    reset();
  }

  return (
    <section id="reservar" className="bg-espresso py-24 sm:py-32">
      <div className="container-edge grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <div>
          <span className="mb-4 block font-sans text-xs font-semibold uppercase tracking-[0.35em] text-gold">
            {t.reservation.kicker}
          </span>
          <h2 className="text-balance font-display text-4xl text-cream sm:text-5xl">
            {t.reservation.heading}
          </h2>
          <p className="mt-5 max-w-md text-lg text-cream/70">
            {t.reservation.intro}
          </p>

          {business.delivery.length > 0 && (
            <div className="mt-10">
              <p className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-cream/50">
                {t.reservation.deliveryIntro}
              </p>
              <div className="flex flex-wrap gap-4">
                {business.delivery.map((d) => (
                  <ButtonLink
                    key={d.name}
                    href={d.url}
                    variant="outline"
                    target="_blank"
                  >
                    {d.name}
                  </ButtonLink>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="rounded-[2rem] bg-espresso-light p-8 sm:p-10">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-4 py-10 text-center"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-espresso">
                  <Check className="h-7 w-7" />
                </span>
                <h3 className="font-display text-2xl text-cream">
                  {fill(t.reservation.success.title, { name: submitted.name })}
                </h3>
                <p className="max-w-sm text-cream/70">
                  {fill(t.reservation.success.body, {
                    date: submitted.date,
                    time: submitted.time,
                    guests: submitted.guests,
                    phone: submitted.phone,
                  })}
                </p>
                <button
                  onClick={() => setSubmitted(null)}
                  className="mt-2 font-sans text-sm font-semibold text-gold underline underline-offset-4"
                >
                  {t.reservation.success.again}
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit(onSubmit)}
                className="grid gap-6 sm:grid-cols-2"
                noValidate
              >
                <div className="sm:col-span-2">
                  <FormField
                    label={t.reservation.form.name}
                    placeholder={t.reservation.form.namePlaceholder}
                    error={errors.name?.message}
                    {...register("name")}
                  />
                </div>
                <FormField
                  label={t.reservation.form.phone}
                  type="tel"
                  placeholder={business.phone.display}
                  error={errors.phone?.message}
                  {...register("phone")}
                />
                <FormField
                  label={t.reservation.form.guests}
                  type="number"
                  min={1}
                  max={20}
                  error={errors.guests?.message}
                  {...register("guests", { valueAsNumber: true })}
                />
                <FormField
                  label={t.reservation.form.date}
                  type="date"
                  error={errors.date?.message}
                  {...register("date")}
                />
                <FormField
                  label={t.reservation.form.time}
                  type="time"
                  error={errors.time?.message}
                  {...register("time")}
                />
                <div className="sm:col-span-2">
                  <FormField
                    label={t.reservation.form.notes}
                    placeholder={t.reservation.form.notesPlaceholder}
                    {...register("notes")}
                  />
                </div>
                <div className="mt-2 sm:col-span-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-full bg-gold px-7 py-3.5 font-sans text-sm font-semibold uppercase tracking-[0.08em] text-espresso transition-all duration-300 hover:bg-gold-light disabled:opacity-60"
                  >
                    {isSubmitting
                      ? t.reservation.form.submitting
                      : t.reservation.form.submit}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
