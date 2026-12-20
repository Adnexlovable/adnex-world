import { PageNavigation } from "@/components/adnex/PageNavigation";
import { useParams, useNavigate } from "react-router-dom";
import { Download, MessageCircle } from "lucide-react";
import { getMachine } from "@/data/machines";
import { forSaleTitle, SITE_URL } from "@/lib/site";
import { waLink } from "@/lib/contact";
import { useLanguage } from "@/contexts/LanguageContext";
import { Header } from "@/components/adnex/Header";
import { Seo } from "@/components/Seo";
import { useSeoOverrides } from "@/hooks/useSeoSettings";
import { WhatsAppButton } from "@/components/adnex/WhatsAppButton";
import { Footer } from "@/components/adnex/Footer";
import { EnquireButton } from "@/components/adnex/EnquireButton";
import { OrderButton } from "@/components/adnex/OrderButton";

export const MachineDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const seoO = useSeoOverrides(slug ? `product:${slug}` : undefined);
  const machine = slug ? getMachine(slug) : undefined;

  if (!machine) {
    return (
      <div className="relative min-h-screen flex flex-col items-center justify-center text-foreground p-6 text-center overflow-hidden">
        <h1 className="font-display text-4xl text-gradient-fire mb-4">Machine not found</h1>
        <button
          onClick={() => navigate("/#machinery")}
          className="px-6 py-3 border border-primary text-primary font-display uppercase tracking-widest"
        >
          {t("machine.back")}
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-foreground">
      <Seo
        title={seoO.title || forSaleTitle(machine.title)}
        description={seoO.description || `${machine.description} For sale in Muscat, Oman.`.slice(0, 160)}
        ogTitle={seoO.og_title}
        ogDescription={seoO.og_description}
        image={seoO.image_url || undefined}
        path={`/machinery/${machine.slug}`}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: machine.title,
          category: machine.category,
          description: machine.description,
          brand: { "@type": "Brand", name: "ADNEX" },
          url: `${SITE_URL}/machinery/${machine.slug}`,
          offers: {
            "@type": "Offer",
            availability: "https://schema.org/InStock",
            priceCurrency: "OMR",
            url: `${SITE_URL}/machinery/${machine.slug}`,
            seller: { "@type": "Organization", name: "ADNEX" },
          },
        }}

      />
      <Header />

      <div className="pt-28 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <PageNavigation fallbackTo="/#machinery" items={[
            { label: t("nav.home"), to: "/#home" },
            { label: t("brand.machinery"), to: "/#machinery" },
            { label: machine.title },
          ]} />

          <div className="grid lg:grid-cols-2 gap-10 mb-16">
            <div className="border border-primary/40 overflow-hidden glow-fire">
              <img
                src={machine.image}
                alt={machine.title}
                className="w-full h-full object-cover aspect-[4/3]"
              />
            </div>
            <div>
              <p className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-3">
                {machine.category}
              </p>
              <h1 className="font-display text-4xl md:text-5xl uppercase tracking-wider mb-3">
                {machine.title}
              </h1>
              <p className="mb-6 text-sm uppercase tracking-[0.18em] text-primary">{t("local.forSale")}</p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                {machine.longDescription}
              </p>

              <div className="grid grid-cols-3 gap-3 mb-8">
                {machine.specs.map((s) => (
                  <div key={s.label} className="border border-border bg-card p-4 text-center">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">
                      {s.label}
                    </p>
                    <p className="font-display text-base text-primary">{s.value}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <EnquireButton subject={machine.title} className="py-4 text-sm" />
                <OrderButton product={machine.title} category={machine.category} />
                <div className="grid sm:grid-cols-2 gap-3">
                  <button
                    onClick={() => import("@/lib/spec-pdf").then((mod) => mod.downloadSpecPdf(machine))}
                    className="flex items-center justify-center gap-2 border border-primary text-primary py-4 font-display text-sm uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <Download className="h-4 w-4" /> {t("machine.download")}
                  </button>
                  <a
                    href={waLink(`Hello ADNEX, I'm interested in the ${machine.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 border border-border text-foreground py-4 font-display text-sm uppercase tracking-widest hover:border-primary hover:text-primary transition-all"
                  >
                    <MessageCircle className="h-4 w-4" /> {t("machine.inquire")}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="border border-border bg-card p-8">
              <h2 className="font-display text-2xl uppercase tracking-wider text-primary mb-6">
                {t("machine.specs")}
              </h2>
              <ul>
                {machine.fullSpecs.map((s) => (
                  <li
                    key={s.label}
                    className="flex justify-between py-3 border-b border-border last:border-0"
                  >
                    <span className="text-muted-foreground text-sm uppercase tracking-wider">
                      {s.label}
                    </span>
                    <span className="font-display text-foreground">{s.value}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-border bg-card p-8">
              <h2 className="font-display text-2xl uppercase tracking-wider text-primary mb-6">
                {t("machine.features")}
              </h2>
              <ul className="space-y-4">
                {machine.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <span className="text-primary font-display">▸</span>
                    <span className="text-foreground/90">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default MachineDetail;