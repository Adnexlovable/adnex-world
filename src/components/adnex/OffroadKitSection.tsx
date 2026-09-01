import { ProductCard } from "./ProductCard";
import suspensionImg from "@/assets/offroad-suspension.jpg";
import snorkelImg from "@/assets/offroad-snorkel.jpg";
import winchImg from "@/assets/offroad-winch.jpg";
import ledsImg from "@/assets/offroad-leds.jpg";

interface OffroadKitSectionProps {
  add: (name: string) => void;
}

const products = [
  {
    title: "Heavy Duty Suspension",
    image: suspensionImg,
    description: "High-performance lift kits designed for rugged terrains in Oman & GCC.",
    price: "Contact for Price",
    specs: [
      { label: "Charge", value: "Nitrogen" },
      { label: "Clearance", value: "Increased" },
    ],
  },
  {
    title: "Air Intake Snorkels",
    image: snorkelImg,
    description: "Protect your engine from dust and water during deep wadi crossings.",
    price: "85 OMR",
    specs: [
      { label: "Material", value: "UV Polyethylene" },
      { label: "Flow", value: "High" },
    ],
  },
  {
    title: "Winches & Recovery",
    image: winchImg,
    description: "Heavy-duty winches and recovery kits for extreme off-road recovery.",
    price: "250 OMR",
    specs: [
      { label: "Capacity", value: "12,000 lbs" },
      { label: "Rope", value: "Synthetic" },
    ],
  },
  {
    title: "LED Offroad Lights",
    image: ledsImg,
    description: "High-intensity LED bars and spot lamps for night desert drives.",
    price: "120 OMR",
    specs: [
      { label: "Rating", value: "IP68" },
      { label: "Output", value: "Ultra Bright" },
    ],
  },
];

export const OffroadKitSection = ({ add }: OffroadKitSectionProps) => (
  <section id="offroad" className="relative py-24 px-6 border-t border-border overflow-hidden">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <p className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-4">
          Performance Gear
        </p>
        <h2 className="font-display text-4xl md:text-6xl uppercase tracking-wider">
          4×4 <span className="text-gradient-fire">Offroad Kit</span>
        </h2>
        <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
          Premium performance gear for ultimate off-road adventures.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <ProductCard
            key={p.title}
            title={p.title}
            image={p.image}
            description={p.description}
            price={p.price}
            specs={p.specs}
            onAdd={() => add(p.title)}
            enquiry
          />
        ))}
      </div>
    </div>
  </section>
);
