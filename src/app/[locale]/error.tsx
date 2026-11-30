"use client";

import { useEffect } from "react";
import { Container } from "@/components/ui/Container";
import { Button, ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";
import { useDictionary } from "@/i18n/DictionaryProvider";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const dict = useDictionary();
  const t = dict.errorPage;

  useEffect(() => {
    // TODO(integration): report to an error-monitoring service (PRD Section 22.1).
    console.error(error);
  }, [error]);

  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">{t.eyebrow}</p>
      <h1 className="mt-3 text-3xl md:text-4xl">{t.title}</h1>
      <p className="mt-4 max-w-sm text-text-secondary">
        {t.descriptionBefore}
        <a href={`tel:${site.contact.phoneHref}`} className="underline">
          {site.contact.phoneDisplay}
        </a>
        {t.descriptionAfter}
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button onClick={reset}>{t.tryAgain}</Button>
        <ButtonLink href="/" variant="secondary">
          {t.backHome}
        </ButtonLink>
      </div>
    </Container>
  );
}
