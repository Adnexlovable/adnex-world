import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ChevronRight, MessageCircle, ShoppingCart } from "lucide-react";
import { Header } from "@/components/adnex/Header";
import { Seo } from "@/components/Seo";
import { WhatsAppButton } from "@/components/adnex/WhatsAppButton";
import { getMachineryBrand } from "@/data/machinery";
import { waLink } from "@/lib/contact";
import NotFound from "./NotFound";

interface Props {
  cartCount: number;
  pulse: boolean;
  add: (name: string) => void;
}

const MachineryBrandDetail = ({ cartCount, pulse, add }: Props) => {
  const { category: categoryId, brand: brandId } = useParams<{
    category: string;
    brand: string;
  }>();
  const result =
    categoryId && brandId ? getMachineryBrand(categoryId, brandId) : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [categoryId, brandId]);

  if (!result) return <NotFound />;
  const { category, brand } = result;

  return (
    <div className="min-h-screen text-foreground">
      <Seo
        title={`${brand.name} ${category.name} | ADNEX Oman`.slice(0, 60)}
        description={`${brand.name} ${category.name.toLowerCase()} models supplied by ADNEX in Oman — specifications, power ratings and import support.`}
        path={`/machinery/${category.id}/${brand.id}`}
      />
      <Header cartCount={cartCount} pulse={pulse} />

      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <Link
              to="/#machinery"
              className="inline-flex items-center gap-2 px-4 py-2 border border-border text-sm font-display uppercase tracking-widest text-foreground hover:border-primary hover:text-primary transition-all"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Machinery
            </Link>

            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-[11px] font-display uppercase tracking-[0.25em] px-3 py-2 border border-border/60 rounded-sm bg-card/40 backdrop-blur-sm"
            >
              <Link
                to="/#machinery"
                className="text-muted-foreground hover:text-primary hover:drop-shadow-[0_0_6px_hsl(var(--primary)/0.7)] transition-all"
              >
                Machinery
              </Link>
              <ChevronRight className="h-3 w-3 text-primary/50" />
              <Link
                to="/#machinery"
                className="text-muted-foreground hover:text-primary hover:drop-shadow-[0_0_6px_hsl(var(--primary)/0.7)] transition-all"
              >
                {category.name}
              </Link>
              <ChevronRight className="h-3 w-3 text-primary/50" />
              <span
                aria-current="page"
                className="px-2 py-1 -my-1 rounded-sm bg-gradient-fire text-primary-foreground shadow-fire"
              >
                {brand.name}
              </span>
            </nav>
          </div>

          <div className="text-center mb-14">
            <p className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-4">
              {category.name}
            </p>
            <h1 className="font-display text-4xl md:text-6xl uppercase tracking-wider">
              {brand.name}{" "}
              <span className="text-gradient-fire">{category.name} Models</span>
            </h1>
          </div>

          {category.brands.length > 1 && (
            <div className="mb-12">
              <p className="font-display text-[10px] uppercase tracking-[0.3em] text-primary text-center mb-4">
                Switch Brand
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {category.brands.map((b) => {
                  const isActive = b.id === brandId;
                  return (
                    <Link
                      key={b.id}
                      to={`/machinery/${category.id}/${b.id}`}
                      aria-current={isActive ? "page" : undefined}
                      className={
                        "text-[11px] font-display uppercase tracking-wider px-4 py-2 border rounded-sm transition-all " +
                        (isActive
                          ? "bg-gradient-fire border-transparent text-primary-foreground shadow-fire"
                          : "cta-button-glow border-primary/50 text-foreground hover:bg-gradient-fire hover:border-transparent hover:text-primary-foreground")
                      }
                    >
                      {b.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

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
                  <h3 className="font-display text-xl uppercase tracking-wider text-primary mb-3">
                    {model.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">{model.desc}</p>

                  <ul className="grid grid-cols-1 gap-1.5 mb-5 border-t border-border pt-3">
                    <li className="flex justify-between text-xs">
                      <span className="text-muted-foreground uppercase tracking-wider">Power</span>
                      <span className="text-primary font-display tracking-wider">{model.power}</span>
                    </li>
                    <li className="flex justify-between text-xs">
                      <span className="text-muted-foreground uppercase tracking-wider">Highlight</span>
                      <span className="text-accent font-display tracking-wider">{model.highlight}</span>
                    </li>
                  </ul>

                  <div className="flex gap-2">
                    <a
                      href={waLink(
                        `Hello ADNEX, I am interested in the ${brand.name} *${model.name}* (${category.name}). Please share details and pricing.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-3 font-display text-xs uppercase tracking-widest border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all rounded-sm"
                    >
                      <MessageCircle className="h-4 w-4" /> Quotation
                    </a>
                    <button
                      onClick={() => add(`${brand.name} ${model.name}`)}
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

export default MachineryBrandDetail;