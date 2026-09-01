/**
 * Specification fields rendered in the admin editor. The labels are the exact
 * labels shown in the public Tier-3 specification table, so what an admin
 * types is literally what the site renders.
 */
export interface SpecFieldDef {
  label: string;
  placeholder?: string;
  options?: string[];
}

export type InventoryKind = "machinery" | "car" | "part";

export const SPEC_FIELDS: Record<InventoryKind, SpecFieldDef[]> = {
  machinery: [
    { label: "Engine Model", placeholder: "e.g. Perkins 1104D-44T" },
    { label: "Engine Power", placeholder: "e.g. 92 HP @ 2200 rpm" },
    { label: "Drive Type", options: ["4WD", "2WD", "AWD", "Tracked"] },
    { label: "Loader Capacity", placeholder: "e.g. 1.0 m³" },
    { label: "Bucket Capacity", placeholder: "e.g. 0.24 m³" },
    { label: "Max Dig Depth", placeholder: "e.g. 5.5 m" },
    { label: "Operating Weight", placeholder: "e.g. 8,070 kg" },
    { label: "Year", placeholder: "e.g. 2022" },
    { label: "Condition", options: ["New", "Certified Pre-Owned", "Used"] },
  ],
  car: [
    { label: "Engine", placeholder: "e.g. 3.0L V6 Turbo" },
    { label: "Transmission", options: ["Automatic", "Manual", "CVT", "Dual Clutch"] },
    { label: "Drivetrain", options: ["4x4", "AWD", "RWD", "FWD"] },
    { label: "Mileage", placeholder: "e.g. 42,000 km" },
    { label: "Specification", options: ["GCC Spec", "US Spec", "Euro Spec", "Japanese Spec"] },
    { label: "Year", placeholder: "e.g. 2023" },
    { label: "Condition", options: ["New", "Certified Pre-Owned", "Used"] },
  ],
  part: [
    { label: "Part Number", placeholder: "e.g. 332/H0891" },
    { label: "Compatible Brands", placeholder: "e.g. JCB, CAT, Komatsu" },
    { label: "Compatible Models", placeholder: "e.g. 3DX, 320D, WA380" },
    {
      label: "Component Category",
      options: [
        "Hydraulics",
        "Engine",
        "Filters",
        "Undercarriage",
        "Electrical",
        "Transmission",
        "Brakes & Axles",
        "Cabin & Body",
      ],
    },
    {
      label: "Stock Status",
      options: ["In Stock", "Low Stock", "Made to Order", "Out of Stock"],
    },
  ],
};

export const KIND_LABEL: Record<InventoryKind, string> = {
  machinery: "Heavy Machinery",
  car: "Automotive / 4x4",
  part: "Spare Parts",
};

export const KIND_ROUTE: Record<InventoryKind, string> = {
  machinery: "/admin/machinery",
  car: "/admin/cars",
  part: "/admin/spare-parts",
};
