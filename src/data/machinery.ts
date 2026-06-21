import backhoeImg from "@/assets/machinery-backhoe.jpg";
import wheelLoaderImg from "@/assets/machinery-wheel-loader.jpg";
import excavatorImg from "@/assets/machinery-excavator.jpg";
import skidSteerImg from "@/assets/machinery-skidsteer.jpg";
import telehandlerImg from "@/assets/machinery-telehandler.jpg";
import craneImg from "@/assets/machinery-crane.jpg";
import dumpTruckImg from "@/assets/machinery-dumptruck.jpg";
import roadImg from "@/assets/machinery-road.jpg";

// Brand-specific equipment photos.
import jcbBackhoe from "@/assets/brand-jcb-backhoe.jpg";
import catBackhoe from "@/assets/brand-cat-backhoe.jpg";
import volvoBackhoe from "@/assets/brand-volvo-backhoe.jpg";
import komatsuBackhoe from "@/assets/brand-komatsu-backhoe.jpg";
import hitachiBackhoe from "@/assets/brand-hitachi-backhoe.jpg";
import catWheelLoader from "@/assets/brand-cat-wheelloader.jpg";
import volvoWheelLoader from "@/assets/brand-volvo-wheelloader.jpg";
import komatsuWheelLoader from "@/assets/brand-komatsu-wheelloader.jpg";
import jcbExcavator from "@/assets/brand-jcb-excavator.jpg";
import hitachiExcavator from "@/assets/brand-hitachi-excavator.jpg";
import komatsuExcavator from "@/assets/brand-komatsu-excavator.jpg";
import catExcavator from "@/assets/brand-cat-excavator.jpg";
import volvoExcavator from "@/assets/brand-volvo-excavator.jpg";
import catSkidSteer from "@/assets/brand-cat-skidsteer.jpg";
import jcbSkidSteer from "@/assets/brand-jcb-skidsteer.jpg";
import bobcatSkidSteer from "@/assets/brand-bobcat-skidsteer.jpg";
import jcbTelehandler from "@/assets/brand-jcb-telehandler.jpg";
import manitouTelehandler from "@/assets/brand-manitou-telehandler.jpg";
import liebherrCrane from "@/assets/brand-liebherr-crane.jpg";
import terexCrane from "@/assets/brand-terex-crane.jpg";
import volvoDumpTruck from "@/assets/brand-volvo-dumptruck.jpg";
import scaniaDumpTruck from "@/assets/brand-scania-dumptruck.jpg";
import dynapacRoad from "@/assets/brand-dynapac-road.jpg";
import bomagRoad from "@/assets/brand-bomag-road.jpg";

export interface MachineryModel {
  name: string;
  power: string;
  highlight: string;
  desc: string;
  img: string;
}

export interface MachineryBrand {
  id: string;
  name: string;
  models: MachineryModel[];
}

export interface MachineryCategory {
  id: string;
  name: string;
  description: string;
  image: string;
  brands: MachineryBrand[];
}

export const MACHINERY_CATEGORIES: MachineryCategory[] = [
  {
    id: "backhoe-loader",
    name: "Backhoe Loader",
    description: "Versatile dig + load workhorses for utilities, civil and municipal jobs.",
    image: backhoeImg,
    brands: [
      {
        id: "jcb",
        name: "JCB",
        models: [
          { name: "JCB 3DX Super", power: "92 HP", highlight: "Dig Depth 4.77 m", desc: "India's most-trusted backhoe in a fuel-efficient package.", img: jcbBackhoe },
          { name: "JCB 3DX Eco", power: "76 HP", highlight: "Dig Depth 4.77 m", desc: "Lower running cost variant for moderate-duty work.", img: jcbBackhoe },
          { name: "JCB 4CX", power: "109 HP", highlight: "Dig Depth 5.88 m", desc: "Heavy-duty 4-wheel-steer flagship backhoe.", img: jcbBackhoe },
        ],
      },
      {
        id: "cat",
        name: "CAT",
        models: [
          { name: "CAT 422F2", power: "92 HP", highlight: "Dig Depth 4.5 m", desc: "Compact, side-shift backhoe loader.", img: catBackhoe },
          { name: "CAT 432F2", power: "109 HP", highlight: "Dig Depth 5.5 m", desc: "Centre-pivot heavy backhoe with extendable dipper.", img: catBackhoe },
          { name: "CAT 444F2", power: "127 HP", highlight: "Dig Depth 6.0 m", desc: "Largest CAT backhoe with serious lift capacity.", img: catBackhoe },
        ],
      },
      {
        id: "volvo",
        name: "Volvo",
        models: [
          { name: "Volvo BL61B", power: "94 HP", highlight: "Dig Depth 4.7 m", desc: "Refined Volvo cab and powertrain reliability.", img: volvoBackhoe },
          { name: "Volvo BL71B", power: "100 HP", highlight: "Dig Depth 5.4 m", desc: "Heavier-class backhoe with extended reach.", img: volvoBackhoe },
        ],
      },
      {
        id: "komatsu",
        name: "Komatsu",
        models: [
          { name: "Komatsu WB93R-5", power: "97 HP", highlight: "Dig Depth 5.55 m", desc: "Centre-pivot backhoe with smooth hydraulics.", img: komatsuBackhoe },
          { name: "Komatsu WB97R-5", power: "97 HP", highlight: "Dig Depth 6.0 m", desc: "Long-reach version for deeper trenching.", img: komatsuBackhoe },
        ],
      },
      {
        id: "hitachi",
        name: "Hitachi",
        models: [
          { name: "Hitachi LX70-7", power: "99 HP", highlight: "Dig Depth 5.0 m", desc: "Smooth Hitachi hydraulics for precise digging.", img: hitachiBackhoe },
          { name: "Hitachi LX110-7", power: "115 HP", highlight: "Dig Depth 5.6 m", desc: "Heavy-class backhoe for tough sites.", img: hitachiBackhoe },
        ],
      },
    ],
  },
  {
    id: "wheel-loader",
    name: "Wheel Loader",
    description: "High-capacity loaders for aggregate, mining, and stockpile handling.",
    image: wheelLoaderImg,
    brands: [
      {
        id: "cat",
        name: "CAT",
        models: [
          { name: "CAT 950 GC", power: "211 HP", highlight: "Bucket 3.0 m³", desc: "Reliable, fuel-efficient mid-size loader.", img: catWheelLoader },
          { name: "CAT 966M", power: "292 HP", highlight: "Bucket 4.2 m³", desc: "Industry standard medium loader.", img: catWheelLoader },
          { name: "CAT 980M", power: "404 HP", highlight: "Bucket 5.7 m³", desc: "Heavy-class quarry loader.", img: catWheelLoader },
        ],
      },
      {
        id: "volvo",
        name: "Volvo",
        models: [
          { name: "Volvo L120H", power: "286 HP", highlight: "Bucket 3.8 m³", desc: "Premium loader with OptiShift transmission.", img: volvoWheelLoader },
          { name: "Volvo L150H", power: "326 HP", highlight: "Bucket 4.5 m³", desc: "High-tipping reach for trucks.", img: volvoWheelLoader },
          { name: "Volvo L180H", power: "365 HP", highlight: "Bucket 5.4 m³", desc: "Quarry-class heavy loader.", img: volvoWheelLoader },
        ],
      },
      {
        id: "komatsu",
        name: "Komatsu",
        models: [
          { name: "Komatsu WA380-8", power: "243 HP", highlight: "Bucket 3.4 m³", desc: "Smooth ECSS hydraulics and great visibility.", img: komatsuWheelLoader },
          { name: "Komatsu WA470-8", power: "299 HP", highlight: "Bucket 4.2 m³", desc: "Workhorse loader for heavy applications.", img: komatsuWheelLoader },
          { name: "Komatsu WA500-8", power: "353 HP", highlight: "Bucket 5.4 m³", desc: "Production-class quarry loader.", img: komatsuWheelLoader },
        ],
      },
    ],
  },
  {
    id: "excavator",
    name: "Excavator",
    description: "Tracked hydraulic excavators for earthmoving, mining and demolition.",
    image: excavatorImg,
    brands: [
      {
        id: "jcb",
        name: "JCB",
        models: [
          { name: "JCB JS205", power: "172 HP", highlight: "Op. Wt. 21 t", desc: "Reliable mid-class crawler excavator.", img: jcbExcavator },
          { name: "JCB JS220", power: "172 HP", highlight: "Op. Wt. 22 t", desc: "Best-selling 22-ton excavator.", img: jcbExcavator },
          { name: "JCB JS305", power: "247 HP", highlight: "Op. Wt. 30 t", desc: "Heavy-class digger with strong breakout.", img: jcbExcavator },
        ],
      },
      {
        id: "hitachi",
        name: "Hitachi",
        models: [
          { name: "Hitachi ZX210LC-6", power: "164 HP", highlight: "Op. Wt. 21 t", desc: "Industry-leading hydraulics and durability.", img: hitachiExcavator },
          { name: "Hitachi ZX350LC-6", power: "271 HP", highlight: "Op. Wt. 35 t", desc: "Heavy-class production excavator.", img: hitachiExcavator },
          { name: "Hitachi ZX490LCH-6", power: "362 HP", highlight: "Op. Wt. 49 t", desc: "Mining-class heavy excavator.", img: hitachiExcavator },
        ],
      },
      {
        id: "komatsu",
        name: "Komatsu",
        models: [
          { name: "Komatsu PC210LC-10", power: "165 HP", highlight: "Op. Wt. 22 t", desc: "Smooth, fuel-efficient 22-ton excavator.", img: komatsuExcavator },
          { name: "Komatsu PC300LC-8", power: "246 HP", highlight: "Op. Wt. 31 t", desc: "Heavy production-class digger.", img: komatsuExcavator },
          { name: "Komatsu PC490LC-11", power: "362 HP", highlight: "Op. Wt. 49 t", desc: "Quarry and mining-class excavator.", img: komatsuExcavator },
        ],
      },
      {
        id: "cat",
        name: "CAT",
        models: [
          { name: "CAT 320", power: "162 HP", highlight: "Op. Wt. 22 t", desc: "Next-gen excavator with payload tech.", img: catExcavator },
          { name: "CAT 336", power: "311 HP", highlight: "Op. Wt. 36 t", desc: "Heavy excavator with assist features.", img: catExcavator },
          { name: "CAT 349", power: "405 HP", highlight: "Op. Wt. 49 t", desc: "Mining-class production digger.", img: catExcavator },
        ],
      },
      {
        id: "volvo",
        name: "Volvo",
        models: [
          { name: "Volvo EC220E", power: "172 HP", highlight: "Op. Wt. 23 t", desc: "Fuel-efficient 22-ton class excavator.", img: volvoExcavator },
          { name: "Volvo EC350E", power: "286 HP", highlight: "Op. Wt. 35 t", desc: "Heavy-class digger with strong arm force.", img: volvoExcavator },
          { name: "Volvo EC480E", power: "362 HP", highlight: "Op. Wt. 48 t", desc: "Mining and quarry production excavator.", img: volvoExcavator },
        ],
      },
    ],
  },
  {
    id: "skid-steer-loader",
    name: "Skid Steer Loader",
    description: "Compact, agile loaders for landscaping, demolition and indoor work.",
    image: skidSteerImg,
    brands: [
      {
        id: "cat",
        name: "CAT",
        models: [
          { name: "CAT 236D3", power: "74 HP", highlight: "Cap. 700 kg", desc: "Reliable mid-size skid steer.", img: catSkidSteer },
          { name: "CAT 246D3", power: "74 HP", highlight: "Cap. 900 kg", desc: "Vertical-lift for higher reach.", img: catSkidSteer },
          { name: "CAT 262D3", power: "74 HP", highlight: "Cap. 1,200 kg", desc: "Large-frame, high-capacity skid steer.", img: catSkidSteer },
        ],
      },
      {
        id: "jcb",
        name: "JCB",
        models: [
          { name: "JCB 155", power: "60 HP", highlight: "Cap. 700 kg", desc: "Single-arm side-entry skid steer.", img: jcbSkidSteer },
          { name: "JCB 175", power: "75 HP", highlight: "Cap. 800 kg", desc: "Excellent visibility from PowerBoom.", img: jcbSkidSteer },
          { name: "JCB 270", power: "75 HP", highlight: "Cap. 1,200 kg", desc: "Heavy-class JCB skid steer.", img: jcbSkidSteer },
        ],
      },
      {
        id: "bobcat",
        name: "Bobcat",
        models: [
          { name: "Bobcat S550", power: "67 HP", highlight: "Cap. 905 kg", desc: "Compact and maneuverable skid steer.", img: bobcatSkidSteer },
          { name: "Bobcat S650", power: "74 HP", highlight: "Cap. 1,135 kg", desc: "Industry-leading vertical-lift skid steer.", img: bobcatSkidSteer },
          { name: "Bobcat S770", power: "92 HP", highlight: "Cap. 1,565 kg", desc: "Largest Bobcat for heavy lifting.", img: bobcatSkidSteer },
        ],
      },
    ],
  },
  {
    id: "telehandler",
    name: "Telehandler",
    description: "Telescopic handlers for lifting, placing and material handling on site.",
    image: telehandlerImg,
    brands: [
      {
        id: "jcb",
        name: "JCB",
        models: [
          { name: "JCB 531-70", power: "109 HP", highlight: "Lift 3.1 t / 7 m", desc: "Compact telehandler for tight sites.", img: jcbTelehandler },
          { name: "JCB 540-170", power: "125 HP", highlight: "Lift 4.0 t / 17 m", desc: "Tallest JCB Loadall for high-rise builds.", img: jcbTelehandler },
          { name: "JCB 560-80", power: "145 HP", highlight: "Lift 6.0 t / 8 m", desc: "Heavy-lift telehandler for industrial use.", img: jcbTelehandler },
        ],
      },
      {
        id: "manitou",
        name: "Manitou",
        models: [
          { name: "Manitou MT-X 625", power: "75 HP", highlight: "Lift 2.5 t / 5.9 m", desc: "Compact rough-terrain telehandler.", img: manitouTelehandler },
          { name: "Manitou MT 1840", power: "100 HP", highlight: "Lift 4.0 t / 18 m", desc: "Tall reach for construction sites.", img: manitouTelehandler },
          { name: "Manitou MHT 10180", power: "175 HP", highlight: "Lift 10 t / 9.6 m", desc: "Heavy industrial telehandler.", img: manitouTelehandler },
        ],
      },
    ],
  },
  {
    id: "crane",
    name: "Crane",
    description: "Mobile and crawler cranes for heavy lifting in construction and ports.",
    image: craneImg,
    brands: [
      {
        id: "liebherr",
        name: "Liebherr",
        models: [
          { name: "Liebherr LTM 1050-3.1", power: "367 HP", highlight: "Cap. 50 t", desc: "All-terrain mobile crane, 38 m boom.", img: liebherrCrane },
          { name: "Liebherr LTM 1100-4.2", power: "455 HP", highlight: "Cap. 100 t", desc: "Versatile 4-axle all-terrain crane.", img: liebherrCrane },
          { name: "Liebherr LTM 1200-5.1", power: "500 HP", highlight: "Cap. 200 t", desc: "Heavy lifting all-terrain crane.", img: liebherrCrane },
        ],
      },
      {
        id: "terex",
        name: "Terex",
        models: [
          { name: "Terex AC 55-3", power: "350 HP", highlight: "Cap. 55 t", desc: "Compact 3-axle all-terrain crane.", img: terexCrane },
          { name: "Terex AC 100", power: "455 HP", highlight: "Cap. 100 t", desc: "Versatile 4-axle all-terrain crane.", img: terexCrane },
          { name: "Terex AC 250-1", power: "510 HP", highlight: "Cap. 250 t", desc: "Heavy-duty 5-axle all-terrain.", img: terexCrane },
        ],
      },
    ],
  },
  {
    id: "dump-trucks",
    name: "Dump Trucks",
    description: "Heavy haul trucks for mining, quarry and bulk transport.",
    image: dumpTruckImg,
    brands: [
      {
        id: "volvo",
        name: "Volvo",
        models: [
          { name: "Volvo A30G", power: "365 HP", highlight: "Payload 28 t", desc: "Articulated hauler for soft ground.", img: volvoDumpTruck },
          { name: "Volvo A40G", power: "476 HP", highlight: "Payload 39 t", desc: "Best-selling 40-ton ADT.", img: volvoDumpTruck },
          { name: "Volvo A60H", power: "673 HP", highlight: "Payload 55 t", desc: "Largest articulated hauler in production.", img: volvoDumpTruck },
        ],
      },
      {
        id: "scania",
        name: "Scania",
        models: [
          { name: "Scania P410 8x4 Tipper", power: "410 HP", highlight: "GVW 41 t", desc: "Rigid tipper for road haul.", img: scaniaDumpTruck },
          { name: "Scania G460 8x4 Tipper", power: "460 HP", highlight: "GVW 41 t", desc: "Powerful long-haul tipper.", img: scaniaDumpTruck },
          { name: "Scania R500 8x4 Tipper", power: "500 HP", highlight: "GVW 41 t", desc: "Premium R-cab heavy tipper.", img: scaniaDumpTruck },
        ],
      },
    ],
  },
  {
    id: "road-equipment",
    name: "Road Equipment",
    description: "Compactors and pavers for asphalt, soil and road construction.",
    image: roadImg,
    brands: [
      {
        id: "dynapac",
        name: "Dynapac",
        models: [
          { name: "Dynapac CA2500D", power: "100 HP", highlight: "Op. Wt. 11 t", desc: "Single-drum smooth soil compactor.", img: dynapacRoad },
          { name: "Dynapac CC2200", power: "55 HP", highlight: "Op. Wt. 7 t", desc: "Tandem asphalt roller.", img: dynapacRoad },
          { name: "Dynapac F1800W", power: "129 HP", highlight: "Pave Width 6 m", desc: "Wheeled asphalt paver.", img: dynapacRoad },
        ],
      },
      {
        id: "bomag",
        name: "Bomag",
        models: [
          { name: "Bomag BW 211 D-5", power: "155 HP", highlight: "Op. Wt. 11 t", desc: "Single-drum vibratory soil compactor.", img: bomagRoad },
          { name: "Bomag BW 174 AP", power: "97 HP", highlight: "Op. Wt. 9 t", desc: "Pivot-steered tandem asphalt roller.", img: bomagRoad },
          { name: "Bomag BF 700 C-2", power: "194 HP", highlight: "Pave Width 9 m", desc: "Tracked asphalt paver.", img: bomagRoad },
        ],
      },
    ],
  },
];

export const getMachineryCategory = (id: string) =>
  MACHINERY_CATEGORIES.find((c) => c.id === id);

export const getMachineryBrand = (categoryId: string, brandId: string) => {
  const category = getMachineryCategory(categoryId);
  if (!category) return undefined;
  const brand = category.brands.find((b) => b.id === brandId);
  if (!brand) return undefined;
  return { category, brand };
};