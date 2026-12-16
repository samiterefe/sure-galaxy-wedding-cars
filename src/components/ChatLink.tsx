"use client";

import type { ReactNode } from "react";
import type { TKey } from "@/data/translations";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";
import { buildTelegramInquiryUrl, whatsappLink } from "@/lib/utils";

interface ChatLinkProps {
  channel: "whatsapp" | "telegram";
  /** Key of the pre-filled message, sent in the visitor's language. */
  message: TKey;
  className?: string;
  children: ReactNode;
}

/** WhatsApp / Telegram link with a translated pre-filled message, for use in server components. */
export function ChatLink({ channel, message, className, children }: ChatLinkProps) {
  const { t } = useLanguage();
  const text = t(message, { site: siteConfig.name });
  return (
    <a
      href={channel === "whatsapp" ? whatsappLink(text) : buildTelegramInquiryUrl(text)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}
