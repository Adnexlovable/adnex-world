import { Link, type LinkProps } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { localizeHref } from "@/lib/site";

/** In-app link that keeps the visitor on /ar when Arabic is the current URL. */
export function LocaleLink({ to, ...rest }: LinkProps) {
  const { lang } = useLanguage();
  const localized = typeof to === "string" ? localizeHref(to, lang) : to;
  return <Link to={localized} {...rest} />;
}

export default LocaleLink;
