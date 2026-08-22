"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { business } from "@/content/site";
import { useT } from "@/components/i18n/I18nProvider";

export function WhatsAppButton() {
  const t = useT();
  const digits = business.phone.whatsapp.replace(/[^\d]/g, "");
  return (
    <motion.a
      href={`https://wa.me/${digits}`}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={t.whatsapp}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-jungle text-cream shadow-[0_10px_30px_-8px_rgba(31,61,43,0.7)] sm:bottom-8 sm:right-8"
    >
      <MessageCircle className="h-6 w-6" strokeWidth={2} />
      <span className="sr-only">{t.whatsapp}</span>
    </motion.a>
  );
}
