"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";
import { copyText } from "@/lib/clipboard";
import { TELEGRAM_URL_LIMIT, buildTelegramInquiryUrl, cn } from "@/lib/utils";
import { TelegramIcon } from "@/components/Icons";

interface TelegramSendLinkProps {
  /** The full message. */
  message: string;
  /** Shorter versions to try, in order, when the full message doesn't fit in a t.me link. */
  shorter?: string[];
  label: string;
  className?: string;
}

/**
 * Opens Telegram with the longest version of the message that fits in a t.me link.
 * If none fits, it copies the full message and opens the chat so it can be pasted.
 */
export function TelegramSendLink({ message, shorter = [], label, className }: TelegramSendLinkProps) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState<boolean | null>(null);
  const url = [message, ...shorter].map(buildTelegramInquiryUrl).find((u) => u.length <= TELEGRAM_URL_LIMIT);

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <a
        href={url ?? siteConfig.telegramUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={url ? undefined : () => void copyText(message).then(setCopied)}
        className="btn-brass w-full"
      >
        <TelegramIcon className="size-4 shrink-0" /> {label}
      </a>
      {!url && copied !== null && (
        <p role="status" className="text-xs leading-relaxed text-graphite">
          {t(copied ? "common.telegramPaste" : "common.copyFailed")}
        </p>
      )}
    </div>
  );
}
