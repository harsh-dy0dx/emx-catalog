import { CATALOG_PARTS, type BrandName } from "./data";

export interface Brand {
  /** URL-safe slug used in /brands/[brandSlug] */
  slug: string;
  /** Display name */
  name: BrandName;
  /** Logo path under /public/brands/ */
  logo: string;
  /** Short marketing description shown on the brand page header */
  tagline: string;
  /** Origin / type — used as a small caption on the brand card */
  origin: string;
}

export const BRANDS: Brand[] = [
  {
    slug: "subros",
    name: "Subros",
    logo: "/brands/subros.png",
    tagline:
      "India's largest manufacturer of automotive air-conditioning systems. OEM supplier to Maruti Suzuki, Tata Motors, Mahindra, Honda, and more.",
    origin: "Founded 1985 · OEM Supplier",
  },
    {
    slug: "mahle-behr",
    name: "Mahle Behr",
    logo: "/brands/mahle.png",
    tagline:
      "German engineering from the MAHLE Group. Premium compressors, condensers, radiators, and thermal management systems for passenger and commercial vehicles.",
    origin: "MAHLE Group · Germany",
  },
  {
    slug: "hanon",
    name: "Hanon",
    logo: "/brands/hanon.png",
    tagline:
      "Korean thermal systems specialist (Hanon Systems). OEM-grade compressors, condensers, evaporators, and HVAC modules for Hyundai, Kia, and global passenger vehicles.",
    origin: "Hanon Systems · South Korea",
  },
  {
    slug: "doowon",
    name: "Doowon",
    logo: "/brands/doowon.png",
    tagline:
      "Korean thermal systems manufacturer (Doowon). OEM-grade compressors, condensers, evaporators, radiators, and HVAC components for Hyundai, Kia, and global passenger vehicles.",
        origin: "Doowon · South Korea",
  },
  {
    slug: "banco",
    name: "Banco",
    logo: "/brands/banco.png",
    tagline:
      "Aluminum condensers and heat exchangers for passenger cars and commercial vehicles.",
    origin: "Banco · India",
  },
  {
    slug: "delphi",
    name: "Delphi",
    logo: "/brands/delphi.png",
    tagline:
      "Delphi Automotive thermal components. OE-quality compressors and air-conditioning parts for global vehicle platforms.",
    origin: "Delphi Technologies · USA",
  },
  {
    slug: "estra",
    name: "Estra",
    logo: "/brands/estra.png",
    tagline:
      "Automotive AC compressors and thermal management components for passenger and commercial vehicles.",
    origin: "Estra · India",
  },
  {
    slug: "hyundai",
    name: "Hyundai",
    logo: "/brands/hyundai.png",
    tagline:
      "Genuine Hyundai OEM parts. Factory-specified compressors, evaporators, heater cores, and HVAC components for Hyundai passenger vehicles.",
    origin: "Hyundai Motor Company · South Korea",
  },
  {
    slug: "motherson",
    name: "Motherson",
    logo: "/brands/motherson.png",
    tagline:
      "Motherson Sumi thermal systems. OE-supplier compressors, evaporators, heaters, radiators, and blower motors for Indian and global vehicle platforms.",
    origin: "Motherson Sumi · India",
  },
  {
    slug: "sanden",
    name: "Sanden",
    logo: "/brands/sanden.png",
    tagline:
      "Japanese AC compressor specialist (Sanden Corporation). Precision-engineered compressors, condensers, evaporators, and thermal components for global passenger and commercial vehicles.",
    origin: "Sanden Corporation · Japan",
  },
  {
    slug: "valeo",
    name: "Valeo",
    logo: "/brands/valeo.png",
    tagline:
      "French automotive supplier (Valeo Group). OE-grade compressors, condensers, evaporators, blower motors, receiver driers, and thermal management systems for global passenger vehicles.",
    origin: "Valeo Group · France",
  },
  {
    slug: "tcci",
    name: "TCCI",
    logo: "/brands/tcci.png",
    tagline:
      "TCCI Manufacturing compressors and thermal components. Reciprocating and scroll compressors for passenger and commercial vehicle air-conditioning systems.",
    origin: "TCCI Manufacturing · USA",
  },
  {
  slug: "mgp",
  name: "MGP",
  logo: "/brands/mgp.png",
  tagline: "Maruti Genuine Parts supplier. OEM-grade compressors, evaporators, heaters, expansion valves, and blower motors for Maruti Suzuki passenger vehicles.",
  origin: "MGP · India",
},
{
  slug: "taco",
  name: "TACO",
  logo: "/brands/taco.png",
  tagline: "Automotive AC components supplier. Compressors, evaporators, condensers, expansion valves, clutch assemblies, and control valves for multiple passenger and commercial vehicle platforms.",
  origin: "TACO · India",
},
{
  slug: "pasio",
  name: "Pasio",
  logo: "/brands/pasio.png",
  tagline: "Automotive fan and blower specialist. Axial condenser fans, radiator fan assemblies, blowers, and blower motors for cars, LCVs, buses, off-road machinery, and tractors.",
  origin: "Pasio · India",
},
{
  slug: "denso",
  name: "Denso",
  logo: "/brands/denso.png",
  tagline: "Japanese OE supplier (DENSO Corporation). Premium compressors, condensers, evaporators, and expansion valves for Audi, Honda, Toyota, and global vehicle platforms.",
  origin: "DENSO Corporation · Japan",
},
{
  slug: "zilax",
  name: "Zilax",
  logo: "/brands/zilax.png",
  tagline: "Automotive condensers and thermal components for premium European and global passenger vehicles.",
  origin: "Zilax · India",
},
{
  slug: "formula",
  name: "Formula",
  logo: "/brands/formula.png",
  tagline: "Evaporators and condensers for European and global passenger vehicles.",
  origin: "Formula · India",
},
{
  slug: "paco",
  name: "Paco",
  logo: "/brands/paco.png",
  tagline: "Condensers and evaporators for Asian, European, and global passenger vehicles.",
  origin: "Paco · India",
},
{
  slug: "ford",
  name: "Ford",
  logo: "/brands/ford.png",
  tagline: "Ford Motor Company genuine and OE-equivalent parts. Compressors, condensers, evaporators, and radiator fan assemblies for Figo, Fiesta, and EcoSport.",
  origin: "Ford Motor Company · USA",
},
{
  slug: "gm",
  name: "GM",
  logo: "/brands/gm.png",
  tagline: "General Motors OE-equivalent parts. Compressors, condensers, and evaporators for Chevrolet Spark, Beat, Sail, Enjoy, and Tavera.",
  origin: "General Motors · USA",
},
{
  slug: "honda",
  name: "Honda",
  logo: "/brands/honda.png",
  tagline: "Honda genuine and OE-equivalent parts. Compressors and evaporators for Amaze, Jazz, BR-V, and Mobilio.",
  origin: "Honda Motor Co. · Japan",
},
{
  slug: "nissan",
  name: "Nissan",
  logo: "/brands/nissan.png",
  tagline: "Nissan OE-equivalent parts. Compressors, evaporators, blower motors, and radiators for Datsun Go, Pulse, Micra, and Sunny.",
  origin: "Nissan Motor Co. · Japan",
},
{
  slug: "renault",
  name: "Renault",
  logo: "/brands/renault.png",
  tagline: "Renault OE-equivalent parts. Compressors, condensers, evaporators, radiators, and fan assemblies for Kwid.",
  origin: "Renault Group · France",
},
{
  slug: "toyota",
  name: "Toyota",
  logo: "/brands/toyota.png",
  tagline: "Toyota OE-equivalent parts. Evaporators, condensers, and compressors for Etios and global Toyota platforms.",
  origin: "Toyota Motor Corporation · Japan",
},
{
  slug: "chemvikas",
  name: "ChemVikas",
  logo: "/brands/chemvikas.png",
  tagline: "AC maintenance chemicals. Coil Shine and C Shine coil cleaners, coil rinse, spray bottles, H D coating, and Butane LPG gas for car AC service.",
  origin: "Chem Vikas · India",
},
];

/** Map slug → brand */
export const BRAND_BY_SLUG: Record<string, Brand> = Object.fromEntries(
  BRANDS.map((b) => [b.slug, b]),
);

/** Map brand name → brand */
export const BRAND_BY_NAME: Record<BrandName, Brand> = Object.fromEntries(
  BRANDS.map((b) => [b.name, b]),
) as Record<BrandName, Brand>;

/** Helper: count parts per brand */
export function getBrandPartCount(brandName: BrandName): number {
  return CATALOG_PARTS.filter((p) => p.brand === brandName).length;
}

/** Helper: list categories that exist for a brand */
export function getBrandCategories(brandName: BrandName): string[] {
  const set = new Set<string>();
  for (const p of CATALOG_PARTS) {
    if (p.brand === brandName) set.add(p.category);
  }
  return Array.from(set).sort();
}
