import { LocaleLink as Link } from "@/components/LocaleLink";
import sedans from "@/assets/cars-sedans.jpg";
import offroad from "@/assets/cars-offroad.jpg";
import luxury from "@/assets/cars-luxury.jpg";
import hatchback from "@/assets/cars-hatchback.jpg";
import carsBg from "@/assets/cars-parallax.jpg";
import { BRANDS, CAR_CATEGORIES } from "@/data/brands";
import { useLanguage } from "@/contexts/LanguageContext";

const categoryImages: Record<string, string> = {
  Sedans: sedans,
  "4×4 / Off-Road": offroad,
  "Luxury & Specialty": luxury,
  Hatchbacks: hatchback,
};

export const CarsSection = () => {
  const { t } = useLanguage();
  return (
  <section
    id="cars"
    className="relative py-24 px-6 parallax-fixed"
    style={{ backgroundImage: `url(${carsBg})` }}
  >
    <div className="absolute inset-0 bg-background/85" />
    <div className="relative max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <p className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-4">
          {t("cars.tag")}
        </p>
        <h2 className="font-display text-4xl md:text-6xl uppercase tracking-wider">
          {t("cars.title")} <span className="text-gradient-fire">{t("cars.titleAccent")}</span>
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 gap-8">
        {CAR_CATEGORIES.map((cat) => (
          <article
            key={cat.title}
            className="group relative overflow-hidden border border-border bg-card/70 backdrop-blur-md transition-all duration-500 hover:border-primary hover:-translate-y-2 glow-fire-hover"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src={categoryImages[cat.title]}
                alt={cat.title}
                loading="lazy"
                width={1280}
                height={832}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 glow-fire"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6">
                <h3 className="font-display text-3xl uppercase tracking-wider text-gradient-fire">
                  {t(`cars.cat.${cat.title}`, cat.title)}
                </h3>
              </div>
            </div>
            <div className="p-6">
              <p className="text-sm text-muted-foreground mb-4">{t(`cars.catDesc.${cat.title}`, cat.description)}</p>
              <div className="flex flex-wrap gap-2">
                {cat.brands.map((id) => {
                  const brand = BRANDS[id];
                  if (!brand) return null;
                  return (
                    <Link
                      key={id}
                      to={`/cars/${id}`}
                      className="text-xs font-display uppercase tracking-wider px-3 py-2 border border-primary/50 text-foreground hover:bg-gradient-fire hover:border-transparent hover:text-primary-foreground transition-all"
                    >
                      + {brand.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
  );
};
