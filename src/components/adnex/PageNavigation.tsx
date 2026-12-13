import { ArrowLeft, ChevronRight } from "lucide-react";
import { LocaleLink as Link } from "@/components/LocaleLink";
import { useLanguage } from "@/contexts/LanguageContext";
import { useRouteHistory } from "@/components/layout/RouteHistory";

export type PageCrumb = { label: string; to?: string };

export function PageNavigation({ items, fallbackTo }: { items: PageCrumb[]; fallbackTo: string }) {
  const { lang } = useLanguage();
  const { back } = useRouteHistory();
  return (
    <div className="mb-8 flex min-w-0 flex-wrap items-center justify-between gap-4">
      <button
        type="button"
        onClick={() => back(fallbackTo)}
        className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-sm border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <ArrowLeft aria-hidden="true" className="h-4 w-4 rtl:rotate-180" />
        {lang === "ar" ? "رجوع" : "Back"}
      </button>
      <nav aria-label={lang === "ar" ? "مسار التنقل" : "Breadcrumb"} className="min-w-0 max-w-full">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 text-xs leading-6">
          {items.map((item, index) => (
            <li key={item.to || index} className="flex min-w-0 items-center gap-2">
              {index > 0 && <ChevronRight aria-hidden="true" className="h-3 w-3 shrink-0 text-primary/60 rtl:rotate-180" />}
              {item.to ? (
                <Link to={item.to} className="break-words text-muted-foreground underline-offset-4 hover:text-primary hover:underline">{item.label}</Link>
              ) : (
                <span aria-current="page" className="break-words font-medium text-primary">{item.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
