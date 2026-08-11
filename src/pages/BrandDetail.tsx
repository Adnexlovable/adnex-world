import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, MessageCircle, ShoppingCart } from "lucide-react";
import { Header } from "@/components/adnex/Header";
import { Seo } from "@/components/Seo";
import { WhatsAppButton } from "@/components/adnex/WhatsAppButton";
import { BRANDS } from "@/data/brands";
import { waLink } from "@/lib/contact";
import NotFound from "./NotFound";

interface Props {
  cartCount: number;
  pulse: boolean;
  add: (name: string) => void;
}

const BrandDetail = ({ cartCount, pulse, add }: Props) => {
  const { brand: brandId } = useParams<{ brand: string }>();
  const brand = brandId ? BRANDS[brandId] : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [brandId]);

  if (!brand) return <NotFound />;

  return (
    <div className="min-h-screen text-foreground">
      <Seo
        title={`${brand.name} ${brand.category} in Oman | ADNEX`.slice(0, 60)}
        description={`Explore ${brand.models.length} ${brand.name} ${brand.category.toLowerCase()} available for import and delivery in Oman through ADNEX.`}
        path={`/cars/${brand.id}`}
      />
      <Header cartCount={cartCount} pulse={pulse} />

      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <Link
            to="/#cars"
            className="inline-flex items-center gap-2 mb-10 px-4 py-2 border border-border text-sm font-display uppercase tracking-widest text-foreground hover:border-primary hover:text-primary transition-all"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Cars
          </Link>

          <div className="text-center mb-14">
            <p className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-4">
              {brand.category}
            </p>
            <h1 className="font-display text-4xl md:text-6xl uppercase tracking-wider">
              {brand.name} <span className="text-gradient-fire">Collection</span>
            </h1>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {brand.models.map((model) => (
              <article
                key={model.name}
                className="group relative overflow-hidden border border-border bg-card transition-all duration-500 hover:border-primary hover:-translate-y-2 glow-fire-hover"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={model.img}
                    alt={model.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl uppercase tracking-wider text-primary mb-2">
                    {model.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">{model.desc}</p>
                  <p className="text-sm text-muted-foreground mb-5">
                    Price: <span className="text-accent font-display tracking-wider">Contact for Price</span>
                  </p>
                  <div className="flex gap-2">
                    <a
                      href={waLink(
                        `Hello ADNEX, I am interested in the ${brand.name} *${model.name}*. Please share details and pricing.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-3 font-display text-xs uppercase tracking-widest border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all rounded-sm"
                    >
                      <MessageCircle className="h-4 w-4" /> Enquiry
                    </a>
                    <button
                      onClick={() => add(`${brand.name} — ${model.name}`)}
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-3 font-display text-xs uppercase tracking-widest bg-primary text-primary-foreground hover:bg-primary/85 transition-all rounded-sm"
                    >
                      <ShoppingCart className="h-4 w-4" /> Add to Cart
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <WhatsAppButton />
    </div>
  );
};

export default BrandDetail;
