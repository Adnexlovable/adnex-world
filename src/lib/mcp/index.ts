import { auth, defineMcp } from "@lovable.dev/mcp-js";
import listProducts from "./tools/list-products";
import getProduct from "./tools/get-product";
import listBrands from "./tools/list-brands";
import createProduct from "./tools/create-product";
import updateProduct from "./tools/update-product";

const projectRef = import.meta.env.VITE_SUPABASE_PROJECT_ID ?? "project-ref-unset";

export default defineMcp({
  name: "adnex-auto-equipment",
  title: "ADNEX auto equipment",
  version: "0.1.0",
  instructions:
    "Tools for the ADNEX auto equipment catalog of heavy machinery and 4x4 vehicles. Use `list_products` and `get_product` to browse inventory, `list_brands` for brands, and `create_product` / `update_product` to manage listings (admin accounts only).",
  auth: auth.oauth.issuer({
    issuer: `https://${projectRef}.supabase.co/auth/v1`,
    acceptedAudiences: "authenticated",
  }),
  tools: [listProducts, getProduct, listBrands, createProduct, updateProduct],
});
