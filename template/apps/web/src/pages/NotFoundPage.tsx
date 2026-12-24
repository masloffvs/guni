import { EmptyArt, EmptyState, TextLink } from "console-ui";
import { useTexts } from "../i18n";

export function NotFoundPage() {
  const t = useTexts();
  return (
    <EmptyState title={t.notFound} art={<EmptyArt />} actions={<TextLink href="/">{t.goHome}</TextLink>} />
  );
}
