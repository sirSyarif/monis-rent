import fs from "fs";
import path from "path";

const STRAPI_PREFIX = "https://strapi.monis.rent";

const CATEGORY_URLS = [
  "https://my.monis.rent/_next/data/ssrQCNmBs2BzOtIJMO3ij/categories/monitors/bali.json?category=monitors&location=bali",
  "https://my.monis.rent/_next/data/ssrQCNmBs2BzOtIJMO3ij/categories/office-accessories/bali.json?category=office-accessories&location=bali",
  "https://my.monis.rent/_next/data/ssrQCNmBs2BzOtIJMO3ij/categories/smart-home/bali.json?category=smart-home&location=bali",
  "https://my.monis.rent/_next/data/ssrQCNmBs2BzOtIJMO3ij/categories/gaming/bali.json?category=gaming&location=bali",
  "https://my.monis.rent/_next/data/ssrQCNmBs2BzOtIJMO3ij/categories/health-and-fitness/bali.json?category=health-and-fitness&location=bali",
  "https://my.monis.rent/_next/data/ssrQCNmBs2BzOtIJMO3ij/categories/audio-and-video/bali.json?category=audio-and-video&location=bali",
  "https://my.monis.rent/_next/data/ssrQCNmBs2BzOtIJMO3ij/categories/furniture/bali.json?category=furniture&location=bali",
  "https://my.monis.rent/_next/data/ssrQCNmBs2BzOtIJMO3ij/categories/computer/bali.json?category=computer&location=bali",
];

async function fetchAll() {
  const allProducts = [];
  const seenIds = new Set();

  for (const url of CATEGORY_URLS) {
    console.log(`Fetching: ${url}`);
    try {
      const res = await fetch(url);
      const json = await res.json();
      const products = json.pageProps?.products || [];
      const categorySlug = json.pageProps?.params?.category || "unknown";

      for (const p of products) {
        if (seenIds.has(p.id)) continue;
        seenIds.add(p.id);

        const attrs = p.attributes;
        const images = (attrs.images?.data || []).map(
          (img) => `${STRAPI_PREFIX}${img.attributes.url}`
        );
        const categories = (attrs.product_categories?.data || []).map(
          (c) => ({
            id: c.id,
            name: c.attributes.name,
            slug: c.attributes.slug,
          })
        );
        const tags = (attrs.product_tags?.data || []).map((t) => ({
          id: t.id,
          name: t.attributes.name,
        }));
        const brand = attrs.product_brand?.data
          ? {
              id: attrs.product_brand.data.id,
              name: attrs.product_brand.data.attributes.brand,
              slug: attrs.product_brand.data.attributes.slug,
            }
          : null;
        const variants = (attrs.product_variants?.data || []).map((v) => ({
          id: v.id,
          monthlyPrice: v.attributes.monthly_price,
        }));

        if (attrs.monthly_price == null) continue;

        allProducts.push({
          id: p.id,
          documentId: p.documentId,
          name: attrs.name,
          slug: attrs.slug,
          sale: attrs.sale,
          description: attrs.short_description || "",
          weeklyPrice: attrs.weekly_price ?? 0,
          monthlyPrice: attrs.monthly_price ?? 0,
          overOneMonthWeeklyPrice: attrs.over_one_month_weekly_price ?? 0,
          images,
          categories,
          tags,
          brand,
          variants,
          primaryCategory: categorySlug,
        });
      }
    } catch (err) {
      console.error(`Failed to fetch ${url}:`, err.message);
    }
  }

  console.log(`\nTotal unique products: ${allProducts.length}`);

  // Generate TypeScript
  const tsContent = generateTypeScript(allProducts);
  const outPath = path.join(process.cwd(), "src", "data", "products.ts");
  fs.writeFileSync(outPath, tsContent, "utf-8");
  console.log(`Written to ${outPath}`);
}

function generateTypeScript(products) {
  const lines = [];

  lines.push(`export const STRAPI_URL = "https://strapi.monis.rent";`);
  lines.push(``);
  lines.push(`export interface ProductCategory {`);
  lines.push(`  id: number;`);
  lines.push(`  name: string;`);
  lines.push(`  slug: string;`);
  lines.push(`}`);
  lines.push(``);
  lines.push(`export interface ProductTag {`);
  lines.push(`  id: number;`);
  lines.push(`  name: string;`);
  lines.push(`}`);
  lines.push(``);
  lines.push(`export interface ProductBrand {`);
  lines.push(`  id: number;`);
  lines.push(`  name: string;`);
  lines.push(`  slug: string | null;`);
  lines.push(`}`);
  lines.push(``);
  lines.push(`export interface ProductVariant {`);
  lines.push(`  id: number;`);
  lines.push(`  monthlyPrice: number;`);
  lines.push(`}`);
  lines.push(``);
  lines.push(`export interface Product {`);
  lines.push(`  id: number;`);
  lines.push(`  documentId: string;`);
  lines.push(`  name: string;`);
  lines.push(`  slug: string;`);
  lines.push(`  sale: number | null;`);
  lines.push(`  description: string;`);
  lines.push(`  weeklyPrice: number;`);
  lines.push(`  monthlyPrice: number;`);
  lines.push(`  overOneMonthWeeklyPrice: number;`);
  lines.push(`  images: string[];`);
  lines.push(`  categories: ProductCategory[];`);
  lines.push(`  tags: ProductTag[];`);
  lines.push(`  brand: ProductBrand | null;`);
  lines.push(`  variants: ProductVariant[];`);
  lines.push(`  primaryCategory: string;`);
  lines.push(`  canvasImage: string;`);
  lines.push(`  addedToCanvas: boolean;`);
  lines.push(`}`);
  lines.push(``);

  lines.push(`export const ALL_PRODUCTS: Product[] = ${JSON.stringify(
    products.map((p) => ({ ...p, canvasImage: `/images/canvas/${p.slug}.png`, addedToCanvas: false })),
    null,
    2
  )};`);
  lines.push(``);

  // Group by primaryCategory
  const categories = [...new Set(products.map((p) => p.primaryCategory))];

  lines.push(`export const CATEGORY_SLUGS = ${JSON.stringify(categories)} as const;`);
  lines.push(`export type CategorySlug = typeof CATEGORY_SLUGS[number];`);
  lines.push(``);

  lines.push(`export const CATEGORY_LABELS: Record<CategorySlug, string> = {`);
  const labelMap = {
    monitors: "Monitors",
    "office-accessories": "Office Accessories",
    "smart-home": "Smart Home",
    gaming: "Gaming",
    "health-and-fitness": "Health & Fitness",
    "audio-and-video": "Audio & Video",
    furniture: "Furniture",
    computer: "Computer",
  };
  for (const slug of categories) {
    lines.push(`  "${slug}": "${labelMap[slug] || slug}",`);
  }
  lines.push(`};`);
  lines.push(``);

  lines.push(`export function getProductsByCategory(category: CategorySlug): Product[] {`);
  lines.push(`  return ALL_PRODUCTS.filter((p) => p.primaryCategory === category);`);
  lines.push(`}`);
  lines.push(``);

  lines.push(`export function getProductById(id: number): Product | undefined {`);
  lines.push(`  return ALL_PRODUCTS.find((p) => p.id === id);`);
  lines.push(`}`);
  lines.push(``);

  lines.push(`export function getProductBySlug(slug: string): Product | undefined {`);
  lines.push(`  return ALL_PRODUCTS.find((p) => p.slug === slug);`);
  lines.push(`}`);
  lines.push(``);

  return lines.join("\n");
}

fetchAll();
