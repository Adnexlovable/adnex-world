import cx210b from "@/assets/case-cx210b.jpg";
import c821f from "@/assets/case-821f.jpg";
import c1107ex from "@/assets/case-1107ex.jpg";
import c580t from "@/assets/case-580t.jpg";
import c865b from "@/assets/case-865b.jpg";
import sr130 from "@/assets/case-sr130.jpg";

export interface MachineSpec {
  label: string;
  value: string;
}

export interface Machine {
  slug: string;
  title: string;
  category: string;
  image: string;
  description: string;
  longDescription: string;
  specs: MachineSpec[];
  fullSpecs: MachineSpec[];
  features: string[];
}

export const machines: Machine[] = [
  {
    slug: "case-cx210b",
    title: "Excavator — Case CX210B",
    category: "Hydraulic Excavator",
    image: cx210b,
    description: "Heavy-duty hydraulic excavator built for serious earthmoving on demanding sites.",
    longDescription:
      "The Case CX210B is a workhorse hydraulic excavator engineered for high productivity in mining, quarrying, and large-scale civil projects. Its robust hydraulics and proven Isuzu engine deliver reliable performance in the harshest desert and coastal conditions across Oman and the GCC.",
    specs: [
      { label: "Model Year", value: "2014" },
      { label: "Engine", value: "157 HP" },
      { label: "Op. Weight", value: "21,500 kg" },
    ],
    fullSpecs: [
      { label: "Model Year", value: "2014" },
      { label: "Engine Power", value: "157 HP (117 kW)" },
      { label: "Operating Weight", value: "21,500 kg" },
      { label: "Bucket Capacity", value: "0.93 m³" },
      { label: "Max Dig Depth", value: "6,650 mm" },
      { label: "Max Reach", value: "9,820 mm" },
      { label: "Travel Speed", value: "5.5 km/h" },
      { label: "Fuel Tank", value: "400 L" },
    ],
    features: [
      "Auto-idle and auto-shutdown for fuel economy",
      "Reinforced X-frame undercarriage",
      "Climate-controlled ROPS/FOPS cab",
      "Hydraulic auxiliary lines for attachments",
    ],
  },
  {
    slug: "case-821f",
    title: "Wheel Loader — Case 821F",
    category: "Wheel Loader",
    image: c821f,
    description: "Powerful wheel loader engineered for high-volume loading and aggregate handling.",
    longDescription:
      "The Case 821F delivers strong breakout force and fast cycle times for aggregate, mining, and stockpile work. Its Tier 3 FPT engine and 5-speed powershift transmission provide smooth performance under continuous load.",
    specs: [
      { label: "Model Year", value: "2015" },
      { label: "Engine", value: "211 HP" },
      { label: "Op. Weight", value: "17,800 kg" },
    ],
    fullSpecs: [
      { label: "Model Year", value: "2015" },
      { label: "Engine Power", value: "211 HP (157 kW)" },
      { label: "Operating Weight", value: "17,800 kg" },
      { label: "Bucket Capacity", value: "3.1 m³" },
      { label: "Breakout Force", value: "14,600 kgf" },
      { label: "Max Dump Height", value: "2,920 mm" },
      { label: "Transmission", value: "5F/3R Powershift" },
      { label: "Fuel Tank", value: "295 L" },
    ],
    features: [
      "Z-bar loader linkage for fast cycle times",
      "Limited slip differentials front and rear",
      "Ride control system for load retention",
      "Spacious low-noise operator cab",
    ],
  },
  {
    slug: "case-1107ex",
    title: "Roller Compactor — Case 1107EX",
    category: "Vibratory Roller",
    image: c1107ex,
    description: "Single drum vibratory roller delivering precise asphalt and soil compaction.",
    longDescription:
      "The Case 1107EX single drum vibratory soil compactor is built for road construction, embankments, and large pad preparation. Dual amplitude vibration provides flexibility across granular and cohesive soils.",
    specs: [
      { label: "Model Year", value: "2016" },
      { label: "Engine", value: "110 HP" },
      { label: "Op. Weight", value: "11,030 kg" },
    ],
    fullSpecs: [
      { label: "Model Year", value: "2016" },
      { label: "Engine Power", value: "110 HP (82 kW)" },
      { label: "Operating Weight", value: "11,030 kg" },
      { label: "Drum Width", value: "2,130 mm" },
      { label: "Centrifugal Force", value: "26,000 kgf" },
      { label: "Frequency", value: "30 / 33 Hz" },
      { label: "Travel Speed", value: "0–11 km/h" },
      { label: "Fuel Tank", value: "240 L" },
    ],
    features: [
      "Dual amplitude / dual frequency",
      "Articulated and oscillating frame",
      "Pad-foot shell kit available",
      "Hydrostatic drum and axle drive",
    ],
  },
  {
    slug: "case-580t",
    title: "Backhoe Loader — Case 580T",
    category: "Backhoe Loader",
    image: c580t,
    description: "Versatile backhoe loader for digging, loading, and lifting on any job site.",
    longDescription:
      "The legendary Case 580T combines a productive front loader with a powerful backhoe in a compact, road-ready package. The go-to machine for utilities, municipal works, and general contracting across Oman.",
    specs: [
      { label: "Model Year", value: "2015" },
      { label: "Engine", value: "97 HP" },
      { label: "Op. Weight", value: "8,050 kg" },
    ],
    fullSpecs: [
      { label: "Model Year", value: "2015" },
      { label: "Engine Power", value: "97 HP (72 kW)" },
      { label: "Operating Weight", value: "8,050 kg" },
      { label: "Loader Capacity", value: "1.0 m³" },
      { label: "Backhoe Dig Depth", value: "4,470 mm" },
      { label: "Backhoe Reach", value: "5,800 mm" },
      { label: "Transmission", value: "Powershuttle 4F/4R" },
      { label: "Fuel Tank", value: "150 L" },
    ],
    features: [
      "ProControl backhoe boom dampening",
      "Pilot-control optional joysticks",
      "Extendahoe dipper for added reach",
      "4WD with limited slip front axle",
    ],
  },
  {
    slug: "case-865b",
    title: "Motor Grader — Case 865B",
    category: "Motor Grader",
    image: c865b,
    description: "Heavy motor grader built to level roads and prepare large industrial pads.",
    longDescription:
      "The Case 865B AWD motor grader handles road maintenance, fine grading, and heavy ripping with confidence. All-wheel drive delivers traction in soft sand and on slopes.",
    specs: [
      { label: "Model Year", value: "2014" },
      { label: "Engine", value: "205 HP" },
      { label: "Op. Weight", value: "15,300 kg" },
    ],
    fullSpecs: [
      { label: "Model Year", value: "2014" },
      { label: "Engine Power", value: "205 HP (153 kW)" },
      { label: "Operating Weight", value: "15,300 kg" },
      { label: "Blade Length", value: "3,660 mm" },
      { label: "Blade Pull", value: "11,800 kgf" },
      { label: "Wheelbase", value: "6,090 mm" },
      { label: "Transmission", value: "Powershift 8F/4R" },
      { label: "Fuel Tank", value: "390 L" },
    ],
    features: [
      "All-wheel drive with creep mode",
      "Heavy-duty rear ripper / scarifier ready",
      "Modulated blade lift for fine control",
      "ROPS/FOPS pressurized cab",
    ],
  },
  {
    slug: "case-sr130",
    title: "Skid Steer Loader — Case SR130",
    category: "Skid Steer Loader",
    image: sr130,
    description: "Agile skid steer loader perfect for tight-quarters loading and material handling.",
    longDescription:
      "The Case SR130 is a compact radial-lift skid steer with the maneuverability needed for landscaping, demolition cleanup, and indoor work. Wide range of attachments turn it into a true multi-tool machine.",
    specs: [
      { label: "Model Year", value: "2015" },
      { label: "Engine", value: "49 HP" },
      { label: "Op. Weight", value: "2,300 kg" },
    ],
    fullSpecs: [
      { label: "Model Year", value: "2015" },
      { label: "Engine Power", value: "49 HP (36 kW)" },
      { label: "Operating Weight", value: "2,300 kg" },
      { label: "Rated Op. Capacity", value: "590 kg" },
      { label: "Tipping Load", value: "1,680 kg" },
      { label: "Lift Height", value: "2,950 mm" },
      { label: "Aux. Hyd. Flow", value: "65 L/min" },
      { label: "Fuel Tank", value: "91 L" },
    ],
    features: [
      "Radial lift for digging and grading tasks",
      "Universal coupler for attachments",
      "Wide step-in cab entry",
      "Hand and foot control configuration",
    ],
  },
];

export const getMachine = (slug: string) => machines.find((m) => m.slug === slug);