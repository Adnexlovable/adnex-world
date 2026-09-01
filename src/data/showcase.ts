/**
 * Deep "Tier 3" listings — realistic, Oman-market machinery and vehicles with
 * multi-angle galleries and full specification tables.
 *
 * Route shapes:
 *   machinery -> /machinery/:category/:brand/:slug
 *   car       -> /cars/:brand/:slug
 *   part      -> /spare-parts/:slug
 */

import telehandler1 from "@/assets/showcase/jcb-540-170-1.jpg";
import telehandler2 from "@/assets/showcase/jcb-540-170-2.jpg";
import telehandler3 from "@/assets/showcase/jcb-540-170-3.jpg";
import telehandler4 from "@/assets/showcase/jcb-540-170-4.jpg";
import backhoe1 from "@/assets/showcase/jcb-3dx-1.jpg";
import backhoe2 from "@/assets/showcase/jcb-3dx-2.jpg";
import backhoe3 from "@/assets/showcase/jcb-3dx-3.jpg";
import backhoe4 from "@/assets/showcase/jcb-3dx-4.jpg";
import excavator1 from "@/assets/showcase/cat-320d-1.jpg";
import excavator2 from "@/assets/showcase/cat-320d-2.jpg";
import excavator3 from "@/assets/showcase/cat-320d-3.jpg";
import excavator4 from "@/assets/showcase/cat-320d-4.jpg";
import loader1 from "@/assets/showcase/komatsu-wa380-1.jpg";
import loader2 from "@/assets/showcase/komatsu-wa380-2.jpg";
import loader3 from "@/assets/showcase/komatsu-wa380-3.jpg";
import loader4 from "@/assets/showcase/komatsu-wa380-4.jpg";
import crane1 from "@/assets/showcase/xcmg-crane-1.jpg";
import crane2 from "@/assets/showcase/xcmg-crane-2.jpg";
import crane3 from "@/assets/showcase/xcmg-crane-3.jpg";
import crane4 from "@/assets/showcase/xcmg-crane-4.jpg";
import rig1 from "@/assets/showcase/xcmg-rig-1.jpg";
import rig2 from "@/assets/showcase/xcmg-rig-2.jpg";
import rig3 from "@/assets/showcase/xcmg-rig-3.jpg";
import rig4 from "@/assets/showcase/xcmg-rig-4.jpg";
import rover1 from "@/assets/showcase/range-rover-1.jpg";
import rover2 from "@/assets/showcase/range-rover-2.jpg";
import rover3 from "@/assets/showcase/range-rover-3.jpg";
import rover4 from "@/assets/showcase/range-rover-4.jpg";
import partEngine from "@/assets/showcase/part-engine-block.jpg";
import partHydraulics from "@/assets/showcase/part-hydraulics.jpg";
import partFilters from "@/assets/showcase/part-filters.jpg";

export interface ShowcaseSpec {
  label: string;
  value: string;
}

export interface ShowcaseListing {
  kind: "machinery" | "car" | "part";
  slug: string;
  /** Machinery category id / car category label / "spare-parts". */
  category: string;
  categoryName: string;
  /** Brand id (machinery + cars). */
  brand?: string;
  brandName?: string;
  title: string;
  tagline: string;
  description: string;
  /** 4–5 diverse angles: exterior, working, cabin, alternate location. */
  gallery: { src: string; caption: string }[];
  /** Headline stat shown on the listing card. */
  headline: string;
  specs: ShowcaseSpec[];
  features: string[];
}

export const SHOWCASE_LISTINGS: ShowcaseListing[] = [
  {
    kind: "machinery",
    slug: "jcb-540-170-telehandler",
    category: "telehandler",
    categoryName: "Telehandler",
    brand: "jcb",
    brandName: "JCB",
    title: "JCB 540-170 Telehandler",
    tagline: "17 m lift height · 4.0 t capacity",
    description:
      "The JCB 540-170 is the highest-demand telescopic handler on Omani construction sites — 4 tonne lift capacity at 17 metres, full-time four-wheel drive and three steering modes for tight block-work and steel erection.",
    headline: "4.0 t · 17.0 m",
    gallery: [
      { src: telehandler1, caption: "Front three-quarter, boom lowered" },
      { src: telehandler2, caption: "Boom fully extended, placing blocks" },
      { src: telehandler3, caption: "Operator cabin and controls" },
      { src: telehandler4, caption: "Working in a desert quarry" },
    ],
    specs: [
      { label: "Engine", value: "JCB EcoMAX 4.4 L, 109 HP (81 kW)" },
      { label: "Drive", value: "Permanent 4WD, 3 steering modes" },
      { label: "Capacity", value: "4,000 kg max lift capacity" },
      { label: "Operating Weight", value: "11,900 kg" },
      { label: "Max Lift Height", value: "17.0 m" },
      { label: "Max Forward Reach", value: "12.8 m" },
      { label: "Transmission", value: "JCB Powershift 6F / 3R" },
      { label: "Hydraulics", value: "140 L/min variable flow" },
      { label: "Tyres", value: "460/70 R24 industrial" },
      { label: "Fuel Tank", value: "150 L" },
    ],
    features: [
      "Hydraulic stabilisers for full-height placement",
      "Q-Fit carriage — forks, bucket, jib and man platform",
      "Longitudinal load moment indicator with audible alert",
      "Air-conditioned ROPS/FOPS cab with sealed filtration",
    ],
  },
  {
    kind: "machinery",
    slug: "2018-jcb-3dx-super-backhoe",
    category: "backhoe-loader",
    categoryName: "Backhoe Loader",
    brand: "jcb",
    brandName: "JCB",
    title: "2018 JCB 3DX Super Backhoe",
    tagline: "92 HP · 4.77 m dig depth",
    description:
      "The workhorse of GCC utilities and civil contracting. This 2018 JCB 3DX Super combines a 1.1 m³ front loader with an extendable-dipper backhoe, ready for trenching, cable laying and municipal works.",
    headline: "92 HP · 8,100 kg",
    gallery: [
      { src: backhoe1, caption: "Front three-quarter in the yard" },
      { src: backhoe2, caption: "Trenching on a utilities job" },
      { src: backhoe3, caption: "Operator cabin and levers" },
      { src: backhoe4, caption: "Loading a tipper at sunset" },
    ],
    specs: [
      { label: "Engine", value: "JCB Dieselmax 4.4 L, 92 HP (68 kW)" },
      { label: "Drive", value: "4WD with limited slip front axle" },
      { label: "Capacity", value: "1.1 m³ loader · 0.24 m³ backhoe bucket" },
      { label: "Operating Weight", value: "8,100 kg" },
      { label: "Max Dig Depth", value: "4,770 mm" },
      { label: "Loader Breakout", value: "6,300 kgf" },
      { label: "Transmission", value: "Synchro-shuttle 4F / 4R" },
      { label: "Model Year", value: "2018" },
      { label: "Hours", value: "6,400 hrs" },
      { label: "Fuel Tank", value: "160 L" },
    ],
    features: [
      "Extendahoe dipper for deeper trenching reach",
      "Side-shift backhoe carriage for kerbside work",
      "Torque converter with two-wheel / four-wheel drive select",
      "Full service history and desert-spec cooling pack",
    ],
  },
  {
    kind: "machinery",
    slug: "cat-320d-excavator",
    category: "excavator",
    categoryName: "Excavator",
    brand: "cat",
    brandName: "CAT",
    title: "CAT 320D Excavator",
    tagline: "148 HP · 20.3 t class",
    description:
      "The Caterpillar 320D remains the benchmark 20-tonne tracked excavator in Oman — proven C6.4 ACERT power, heavy-duty undercarriage and hydraulics tuned for rock, sand and demolition work.",
    headline: "148 HP · 20.3 t",
    gallery: [
      { src: excavator1, caption: "Side profile in the equipment yard" },
      { src: excavator2, caption: "Digging a rock face at a quarry" },
      { src: excavator3, caption: "Cabin, joysticks and monitor" },
      { src: excavator4, caption: "Coastal site work at sunset" },
    ],
    specs: [
      { label: "Engine", value: "CAT C6.4 ACERT, 148 HP (110 kW)" },
      { label: "Drive", value: "Hydrostatic two-speed track drive" },
      { label: "Capacity", value: "0.91 m³ general purpose bucket" },
      { label: "Operating Weight", value: "20,300 kg" },
      { label: "Max Dig Depth", value: "6,720 mm" },
      { label: "Max Reach", value: "9,860 mm" },
      { label: "Swing Speed", value: "11.3 rpm" },
      { label: "Travel Speed", value: "5.5 km/h" },
      { label: "Undercarriage", value: "800 mm triple-grouser shoes" },
      { label: "Fuel Tank", value: "410 L" },
    ],
    features: [
      "Auxiliary hydraulic lines for breaker and pulveriser",
      "Reinforced boom and stick for rock applications",
      "Heavy-duty pre-cleaner and desert cooling package",
      "Pressurised ROPS cab with air suspension seat",
    ],
  },
  {
    kind: "machinery",
    slug: "komatsu-wa380-wheel-loader",
    category: "wheel-loader",
    categoryName: "Wheel Loader",
    brand: "komatsu",
    brandName: "Komatsu",
    title: "Komatsu WA380 Wheel Loader",
    tagline: "191 HP · 3.4 m³ bucket",
    description:
      "A production-class loader built for aggregate yards and crusher feeding. The WA380 pairs Komatsu SAA6D107E power with a lock-up torque converter for fast, fuel-efficient load-and-carry cycles.",
    headline: "191 HP · 3.4 m³",
    gallery: [
      { src: loader1, caption: "Front three-quarter, bucket grounded" },
      { src: loader2, caption: "Loading aggregate into a haul truck" },
      { src: loader3, caption: "Cab view over the loader arms" },
      { src: loader4, caption: "Stockpile work in a desert quarry" },
    ],
    specs: [
      { label: "Engine", value: "Komatsu SAA6D107E, 191 HP (142 kW)" },
      { label: "Drive", value: "4WD, lock-up torque converter" },
      { label: "Capacity", value: "3.4 m³ rock bucket" },
      { label: "Operating Weight", value: "18,300 kg" },
      { label: "Breakout Force", value: "16,300 kgf" },
      { label: "Dump Clearance", value: "2,930 mm at 45°" },
      { label: "Transmission", value: "Automatic 4F / 4R powershift" },
      { label: "Tyres", value: "23.5 R25 L3" },
      { label: "Turning Radius", value: "6,290 mm" },
      { label: "Fuel Tank", value: "310 L" },
    ],
    features: [
      "SmartLoader logic reduces fuel burn on light loads",
      "Hydraulic ride control for load retention on haul roads",
      "Auto-reversing hydraulic cooling fan for dusty sites",
      "KOMTRAX telematics with hour and fuel reporting",
    ],
  },
  {
    kind: "machinery",
    slug: "xcmg-qy50k-mobile-crane",
    category: "mobile-crane",
    categoryName: "Mobile Crane",
    brand: "xcmg",
    brandName: "XCMG",
    title: "XCMG QY50K Mobile Crane",
    tagline: "50 t capacity · 40 m boom",
    description:
      "The XCMG QY50K truck crane is the most requested 50-tonne class lifter in Oman — five-section U-profile boom, fast road transit and a hydraulic outrigger footprint suited to plant and port work.",
    headline: "50 t · 40 m boom",
    gallery: [
      { src: crane1, caption: "Front three-quarter, boom stowed" },
      { src: crane2, caption: "Lifting a steel beam on site" },
      { src: crane3, caption: "Crane operator cabin" },
      { src: crane4, caption: "Night lift at an industrial plant" },
    ],
    specs: [
      { label: "Engine", value: "Weichai WP10, 336 HP (247 kW)" },
      { label: "Drive", value: "6x4 carrier, hydraulic outriggers" },
      { label: "Capacity", value: "50,000 kg max rated load" },
      { label: "Operating Weight", value: "38,500 kg" },
      { label: "Main Boom", value: "11.3 m – 40.0 m, 5 sections" },
      { label: "Jib", value: "9.0 m / 15.0 m bi-fold" },
      { label: "Max Lift Height", value: "55.0 m with jib" },
      { label: "Outrigger Span", value: "7.0 m × 6.4 m" },
      { label: "Travel Speed", value: "75 km/h" },
      { label: "Fuel Tank", value: "400 L" },
    ],
    features: [
      "Load moment indicator with anti two-block protection",
      "Single-cylinder boom telescoping for faster cycles",
      "Free-on-wheels pick and carry within chart limits",
      "Full outrigger pads, hook blocks and load charts supplied",
    ],
  },
  {
    kind: "machinery",
    slug: "xcmg-xr260e-rotary-drilling-rig",
    category: "piling-machine",
    categoryName: "Piling Machine",
    brand: "xcmg",
    brandName: "XCMG",
    title: "XCMG XR260E Rotary Drilling Rig",
    tagline: "2.0 m pile diameter · 88 m depth",
    description:
      "A mid-class rotary rig sized for Gulf infrastructure piling: bridges, towers and marine works. The XR260E delivers 260 kN·m of rotary torque with a friction Kelly bar for deep bored piles.",
    headline: "260 kN·m · 88 m",
    gallery: [
      { src: rig1, caption: "Full machine, mast upright" },
      { src: rig2, caption: "Drilling a bored pile on site" },
      { src: rig3, caption: "Cab with drilling depth display" },
      { src: rig4, caption: "Desert bridge foundation works" },
    ],
    specs: [
      { label: "Engine", value: "Cummins QSL9, 354 HP (261 kW)" },
      { label: "Drive", value: "Tracked, hydraulic expanding undercarriage" },
      { label: "Capacity", value: "2,000 mm max pile diameter" },
      { label: "Operating Weight", value: "82,000 kg" },
      { label: "Rotary Torque", value: "260 kN·m" },
      { label: "Max Drilling Depth", value: "88 m (friction Kelly)" },
      { label: "Main Winch Pull", value: "250 kN" },
      { label: "Crowd Force", value: "220 kN" },
      { label: "Mast Height", value: "23.4 m" },
      { label: "Fuel Tank", value: "600 L" },
    ],
    features: [
      "Kelly bar, auger and core barrel tooling available",
      "Automatic mast verticality adjustment",
      "Depth, torque and inclination recording in cab",
      "Self-erecting mast for fast site mobilisation",
    ],
  },
  {
    kind: "car",
    slug: "range-rover-vogue-v8",
    category: "Luxury & Specialty",
    categoryName: "Luxury & Specialty",
    brand: "rangerover",
    brandName: "Range Rover",
    title: "Range Rover Vogue V8",
    tagline: "Supercharged 5.0 V8 · GCC spec",
    description:
      "Flagship GCC-specification Range Rover Vogue with the supercharged 5.0-litre V8, full leather cabin and Terrain Response 2 — equally at home on Muscat boulevards and Sharqiya dunes.",
    headline: "518 HP · 4WD",
    gallery: [
      { src: rover1, caption: "Front view, golden hour" },
      { src: rover2, caption: "Desert dune drive at sunset" },
      { src: rover3, caption: "Full leather interior" },
      { src: rover4, caption: "Rear three-quarter at night" },
    ],
    specs: [
      { label: "Engine", value: "5.0 L supercharged V8, 518 HP" },
      { label: "Drive", value: "Permanent 4WD, two-speed transfer case" },
      { label: "Capacity", value: "5 seats · 909 L luggage" },
      { label: "Kerb Weight", value: "2,360 kg" },
      { label: "Transmission", value: "8-speed automatic" },
      { label: "0–100 km/h", value: "5.4 s" },
      { label: "Suspension", value: "Electronic air suspension" },
      { label: "Wading Depth", value: "900 mm" },
      { label: "Specification", value: "GCC, full option" },
      { label: "Fuel Tank", value: "105 L" },
    ],
    features: [
      "Terrain Response 2 with automatic surface detection",
      "Massaging, heated and cooled front seats",
      "Meridian surround audio and rear entertainment",
      "GCC cooling pack and full service history",
    ],
  },
  {
    kind: "part",
    slug: "heavy-duty-engine-blocks",
    category: "spare-parts",
    categoryName: "Machinery Spare Parts",
    title: "Heavy Duty Engine Blocks",
    tagline: "Remanufactured & new short blocks",
    description:
      "Remanufactured and new engine blocks for CAT, Komatsu, JCB and Cummins powered machines — bored, honed and pressure tested, supplied with gasket kits and a written warranty.",
    headline: "CAT · Komatsu · JCB",
    gallery: [
      { src: partEngine, caption: "Reconditioned engine block on pallet" },
      { src: partHydraulics, caption: "Workshop component inventory" },
      { src: partFilters, caption: "Matching service parts in stock" },
    ],
    specs: [
      { label: "Engine", value: "CAT C6.4 / C7.1, Komatsu SAA6D107, JCB Dieselmax" },
      { label: "Condition", value: "Remanufactured or new OEM" },
      { label: "Capacity", value: "4-cyl and 6-cyl blocks in stock" },
      { label: "Testing", value: "Crack tested and pressure tested" },
      { label: "Warranty", value: "6 months on remanufactured units" },
      { label: "Lead Time", value: "Ex-stock Muscat or 7–14 days" },
    ],
    features: [
      "Bore, hone and line-bore to OEM tolerance",
      "Supplied with full gasket and seal kit",
      "Crankshaft, pistons and liners available as a package",
      "Installation support through partner workshops in Oman",
    ],
  },
  {
    kind: "part",
    slug: "hydraulic-pumps-cylinders",
    category: "spare-parts",
    categoryName: "Machinery Spare Parts",
    title: "Hydraulic Pumps & Cylinders",
    tagline: "Main pumps, rams and seal kits",
    description:
      "Main hydraulic pumps, travel motors, boom and bucket cylinders plus complete seal kits for excavators, loaders and backhoes — tested on a flow bench before dispatch.",
    headline: "Tested & warrantied",
    gallery: [
      { src: partHydraulics, caption: "Pumps and cylinders ready for dispatch" },
      { src: partEngine, caption: "Workshop rebuild bay" },
      { src: partFilters, caption: "Filtration to protect new hydraulics" },
    ],
    specs: [
      { label: "Engine", value: "Suits 7 t – 50 t hydraulic machines" },
      { label: "Products", value: "Main pumps, travel and swing motors" },
      { label: "Capacity", value: "Up to 350 bar working pressure" },
      { label: "Cylinders", value: "Boom, arm, bucket and stabiliser rams" },
      { label: "Testing", value: "Flow and pressure bench tested" },
      { label: "Warranty", value: "6 months on rebuilt units" },
    ],
    features: [
      "Chrome rods re-machined and re-plated in house",
      "Genuine and premium aftermarket seal kits",
      "Hose assemblies crimped to length on request",
      "Exchange units available to cut machine downtime",
    ],
  },
  {
    kind: "part",
    slug: "industrial-filters",
    category: "spare-parts",
    categoryName: "Machinery Spare Parts",
    title: "Industrial Filters",
    tagline: "Oil, fuel, air and hydraulic",
    description:
      "Full filtration programme for heavy machinery running in Gulf dust and heat — oil, fuel, water separator, hydraulic and heavy-duty air filters held in stock in Muscat.",
    headline: "Ex-stock Muscat",
    gallery: [
      { src: partFilters, caption: "Filter stock on warehouse shelving" },
      { src: partEngine, caption: "Matched to engine service kits" },
      { src: partHydraulics, caption: "Hydraulic filtration components" },
    ],
    specs: [
      { label: "Engine", value: "CAT, Komatsu, JCB, Volvo, Cummins" },
      { label: "Types", value: "Oil, fuel, air, hydraulic, cabin" },
      { label: "Capacity", value: "Bulk service kits per machine model" },
      { label: "Rating", value: "Heavy dust two-stage air elements" },
      { label: "Brands", value: "Genuine OEM and premium aftermarket" },
      { label: "Lead Time", value: "Same-day dispatch from Muscat" },
    ],
    features: [
      "Complete 250 / 500 / 1000 hour service kits",
      "Two-stage air cleaners for desert operation",
      "Water separators for high-sulphur fuel",
      "Bulk pricing for fleet maintenance contracts",
    ],
  },
];

export const getShowcaseListing = (slug: string) =>
  SHOWCASE_LISTINGS.find((l) => l.slug === slug);

/** Listings for a machinery category + brand pair. */
export const machineryListings = (categoryId: string, brandId: string) =>
  SHOWCASE_LISTINGS.filter(
    (l) => l.kind === "machinery" && l.category === categoryId && l.brand === brandId,
  );

/** Listings for a car brand. */
export const carListings = (brandId: string) =>
  SHOWCASE_LISTINGS.filter((l) => l.kind === "car" && l.brand === brandId);

export const sparePartListings = () =>
  SHOWCASE_LISTINGS.filter((l) => l.kind === "part");

/** Canonical route for any listing. */
export const listingPath = (l: ShowcaseListing) =>
  l.kind === "machinery"
    ? `/machinery/${l.category}/${l.brand}/${l.slug}`
    : l.kind === "car"
      ? `/cars/${l.brand}/${l.slug}`
      : `/spare-parts/${l.slug}`;

/** Find the listing that matches a model name inside a brand listing page. */
export const listingForModel = (
  kind: "machinery" | "car",
  brandId: string,
  modelName: string,
) => {
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  return SHOWCASE_LISTINGS.find(
    (l) =>
      l.kind === kind &&
      l.brand === brandId &&
      (norm(l.title).includes(norm(modelName)) || norm(modelName).includes(norm(l.title))),
  );
};
