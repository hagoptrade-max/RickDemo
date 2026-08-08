export type Wheel = {
  id: string;
  brand: string;
  model: string;
  finish: string;
  size: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  tags?: ("new" | "sale" | "usa" | "in-stock" | "bestseller")[];
  category: "commercial" | "hd-pickup" | "dually" | "off-road";
};

export type Tire = {
  id: string;
  brand: string;
  model: string;
  size: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  type: "all-terrain" | "mud-terrain" | "highway" | "commercial";
};

export type Accessory = {
  id: string;
  brand: string;
  name: string;
  category: "jacks" | "lift-kits" | "recovery" | "lighting" | "air" | "toolboxes";
  price: number;
  rating: number;
  reviews: number;
  image: string;
  tag?: string;
};

export type Brand = {
  id: string;
  name: string;
  category: "wheels" | "tires" | "accessories";
  since?: string;
  image: string;
};

/* Real product data sourced from client Supabase (autosync-wheels bucket for wheels,
   blog-images bucket for tires). Curated for HD-pickup / commercial audience. */

export const wheels: Wheel[] = [
  {
    id: "vision-363-razor-red",
    brand: "Vision",
    model: "363 Razor",
    finish: "Gloss Black · Milled · Red Tint",
    size: "24×12",
    price: 649,
    rating: 4.9,
    reviews: 412,
    image:
      "https://storage.googleapis.com/autosync-wheels/Vision/Razor_363_Gloss_Black_Milled-Spokes-Red-Tint_8-lug_0001.png",
    tags: ["new", "bestseller", "in-stock"],
    category: "hd-pickup",
  },
  {
    id: "method-mr803-titanium",
    brand: "Method",
    model: "MR803",
    finish: "Gloss Titanium · Machined Lip",
    size: "22×10",
    price: 549,
    rating: 4.9,
    reviews: 328,
    image:
      "https://storage.googleapis.com/autosync-wheels/Method/MR803_GTML_Gloss_Titanium_Machined-Lip_8-lug_0001.png",
    tags: ["usa", "bestseller"],
    category: "hd-pickup",
  },
  {
    id: "vision-361-spyder",
    brand: "Vision",
    model: "361 Spyder",
    finish: "Satin Black",
    size: "24×12",
    price: 599,
    rating: 4.8,
    reviews: 234,
    image:
      "https://storage.googleapis.com/autosync-wheels/Vision/Spyder_361_Satin_Black_8-lug_0001.png",
    tags: ["in-stock"],
    category: "hd-pickup",
  },
  {
    id: "raceline-stryker-954m",
    brand: "Raceline",
    model: "Stryker 954M",
    finish: "Satin Black · Milled Dimples",
    size: "22×10",
    price: 429,
    rating: 4.8,
    reviews: 890,
    image:
      "https://storage.googleapis.com/autosync-wheels/Raceline/Stryker_954M_Satin_Black_Milled-Dimples_8-lug_0001.png",
    tags: ["bestseller", "in-stock", "usa"],
    category: "hd-pickup",
  },
  {
    id: "lock-krawler-bronze",
    brand: "Lock Offroad",
    model: "Krawler",
    finish: "Matte Bronze · Black Ring",
    size: "22×10",
    price: 489,
    rating: 4.9,
    reviews: 168,
    image:
      "https://storage.googleapis.com/autosync-wheels/Lock_Offroad/Krawler_BRZ_Matte_Bronze_Matte-Black-Ring_8-lug_0001.png",
    tags: ["new", "usa"],
    category: "off-road",
  },
  {
    id: "method-mr804-machined",
    brand: "Method",
    model: "MR804",
    finish: "Machined Silver · Clear Coat",
    size: "22×10",
    price: 499,
    rating: 4.8,
    reviews: 214,
    image:
      "https://storage.googleapis.com/autosync-wheels/Method/MR804_M_Machined_Silver_Clear-Coat_8-lug_0001.png",
    tags: ["usa", "in-stock"],
    category: "hd-pickup",
  },
  {
    id: "lock-matrix-matte",
    brand: "Lock Offroad",
    model: "Matrix",
    finish: "Matte Black · Black Ring",
    size: "22×10",
    price: 449,
    rating: 4.8,
    reviews: 302,
    image:
      "https://storage.googleapis.com/autosync-wheels/Lock_Offroad/Matrix_MB_Matte_Black_Matte-Black-Ring_8-lug_0001.png",
    tags: ["bestseller", "in-stock"],
    category: "off-road",
  },
  {
    id: "4play-4p70-brushed",
    brand: "4PLAY",
    model: "4P70",
    finish: "Brushed Black · Tinted Clear",
    size: "22×12",
    price: 579,
    rating: 4.7,
    reviews: 156,
    image:
      "https://storage.googleapis.com/autosync-wheels/4PLAY/4P70_BB_Brushed_Black_0001.png",
    tags: ["new"],
    category: "hd-pickup",
  },
  {
    id: "method-mr802-double-black",
    brand: "Method",
    model: "MR802",
    finish: "Double Black · Milled",
    size: "22×10",
    price: 519,
    rating: 4.9,
    reviews: 442,
    image:
      "https://storage.googleapis.com/autosync-wheels/Method/MR802_DBM_Double-Black_Milled_8-lug_0001.png",
    tags: ["usa", "bestseller"],
    category: "hd-pickup",
  },
  {
    id: "vision-363-razor-chrome",
    brand: "Vision",
    model: "363 Razor",
    finish: "Chrome",
    size: "24×12",
    price: 749,
    rating: 4.8,
    reviews: 128,
    image:
      "https://storage.googleapis.com/autosync-wheels/Vision/Razor_363_Chrome_8-lug_0001.png",
    tags: ["in-stock"],
    category: "dually",
  },
  {
    id: "lock-matrix-grey",
    brand: "Lock Offroad",
    model: "Matrix",
    finish: "Matte Grey · Black Ring",
    size: "22×10",
    price: 449,
    rating: 4.8,
    reviews: 187,
    image:
      "https://storage.googleapis.com/autosync-wheels/Lock_Offroad/Matrix_MG_Matte_Grey_Matte-Black-Ring_8-lug_0001.png",
    tags: ["sale"],
    category: "off-road",
  },
  {
    id: "raceline-rogue-958t",
    brand: "Raceline",
    model: "Rogue 958T",
    finish: "Titanium",
    size: "20×9",
    price: 389,
    rating: 4.7,
    reviews: 620,
    image:
      "https://storage.googleapis.com/autosync-wheels/Raceline/Rogue_958T_Titanium_8-lug_0001.png",
    tags: ["sale", "in-stock", "usa"],
    category: "hd-pickup",
  },
];

export const tires: Tire[] = [
  {
    id: "michelin-defender-ltx",
    brand: "Michelin",
    model: "Defender LTX M/S 2",
    size: "LT265/70R18",
    price: 329,
    rating: 4.9,
    reviews: 2140,
    image:
      "https://xdcuvkcijssmazxwewxe.supabase.co/storage/v1/object/public/blog-images/michelin/ltx/LTX%20.jpg",
    type: "highway",
  },
  {
    id: "michelin-agilis-cc2",
    brand: "Michelin",
    model: "Agilis CrossClimate 2",
    size: "LT275/70R18",
    price: 359,
    rating: 4.8,
    reviews: 620,
    image:
      "https://xdcuvkcijssmazxwewxe.supabase.co/storage/v1/object/public/blog-images/michelin/agilis/AGILIS.jpeg",
    type: "commercial",
  },
  {
    id: "michelin-agilis-cc",
    brand: "Michelin",
    model: "Agilis CrossClimate",
    size: "LT285/70R17",
    price: 339,
    rating: 4.8,
    reviews: 812,
    image:
      "https://xdcuvkcijssmazxwewxe.supabase.co/storage/v1/object/public/blog-images/michelin/agilis/AGILIS.jpeg",
    type: "all-terrain",
  },
  {
    id: "rovelo-ridgetrak-rt",
    brand: "Rovelo",
    model: "Ridgetrak R/T RT01",
    size: "LT285/70R17",
    price: 249,
    rating: 4.7,
    reviews: 480,
    image:
      "https://xdcuvkcijssmazxwewxe.supabase.co/storage/v1/object/public/blog-images/rovelo/ridgetrak-r-t-rt01/rovelo-ridgetrak-a-t-ii.webp",
    type: "mud-terrain",
  },
  {
    id: "michelin-latitude-sport",
    brand: "Michelin",
    model: "Latitude Sport 3",
    size: "275/50R20",
    price: 419,
    rating: 4.8,
    reviews: 322,
    image:
      "https://xdcuvkcijssmazxwewxe.supabase.co/storage/v1/object/public/blog-images/michelin/latitude/LATITUDE%20.jpeg",
    type: "highway",
  },
  {
    id: "hercules-terra-trac",
    brand: "Hercules",
    model: "Terra Trac Cross-V AW",
    size: "245/60R18",
    price: 199,
    rating: 4.7,
    reviews: 610,
    image:
      "https://xdcuvkcijssmazxwewxe.supabase.co/storage/v1/object/public/blog-images/hercules/terra-trac-cross-v-aw/terra-trac-cross-v-aw-3ql-motiv-align-429-1180x1180.webp",
    type: "all-terrain",
  },
  {
    id: "michelin-crossclimate-2",
    brand: "Michelin",
    model: "CrossClimate 2",
    size: "235/50R17",
    price: 279,
    rating: 4.9,
    reviews: 1420,
    image:
      "https://xdcuvkcijssmazxwewxe.supabase.co/storage/v1/object/public/blog-images/michelin/crossclimate2/CROSSCLIMATE2%201.webp",
    type: "highway",
  },
  {
    id: "michelin-primacy-as",
    brand: "Michelin",
    model: "Primacy A/S",
    size: "225/60R18",
    price: 239,
    rating: 4.8,
    reviews: 780,
    image:
      "https://xdcuvkcijssmazxwewxe.supabase.co/storage/v1/object/public/blog-images/michelin/primacy/PRIMACY%201.webp",
    type: "highway",
  },
];

export const accessories: Accessory[] = [
  {
    id: "hi-lift-jack",
    brand: "Hi-Lift",
    name: "Hi-Lift 48\" Cast/Steel Jack",
    category: "jacks",
    price: 129,
    rating: 4.9,
    reviews: 3210,
    image:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1600&q=80",
    tag: "USA Made",
  },
  {
    id: "bora-hyd-jack",
    brand: "BORA",
    name: "3-Ton Heavy-Duty Floor Jack",
    category: "jacks",
    price: 249,
    rating: 4.8,
    reviews: 890,
    image:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1600&q=80",
    tag: "Bestseller",
  },
  {
    id: "rough-country-6in",
    brand: "Rough Country",
    name: "6\" Lift Kit · F-250/350",
    category: "lift-kits",
    price: 1499,
    rating: 4.8,
    reviews: 640,
    image:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1600&q=80",
    tag: "USA Made",
  },
  {
    id: "warn-vr-evo",
    brand: "Warn",
    name: "VR EVO 12-S Winch (12,000 lb)",
    category: "recovery",
    price: 749,
    rating: 4.9,
    reviews: 512,
    image:
      "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&w=1600&q=80",
    tag: "New",
  },
  {
    id: "rigid-pro-40",
    brand: "Rigid Industries",
    name: "40\" E-Series LED Light Bar",
    category: "lighting",
    price: 1099,
    rating: 4.9,
    reviews: 340,
    image:
      "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1600&q=80",
    tag: "USA Made",
  },
  {
    id: "viair-450p",
    brand: "VIAIR",
    name: "450P-RV Automatic Portable Compressor",
    category: "air",
    price: 379,
    rating: 4.8,
    reviews: 1180,
    image:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1600&q=80",
    tag: "Bestseller",
  },
  {
    id: "uws-crossover",
    brand: "UWS",
    name: "69\" Crossover Truck Tool Box",
    category: "toolboxes",
    price: 549,
    rating: 4.7,
    reviews: 520,
    image:
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1600&q=80",
    tag: "USA Made",
  },
  {
    id: "arb-osram-40",
    brand: "ARB",
    name: "Intensity IQ 40\" Bar",
    category: "lighting",
    price: 899,
    rating: 4.8,
    reviews: 210,
    image:
      "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1600&q=80",
  },
];

export const brands: Brand[] = [
  {
    id: "vision",
    name: "Vision Wheels",
    category: "wheels",
    since: "1976",
    image:
      "https://storage.googleapis.com/autosync-wheels/Vision/Razor_363_Gloss_Black_Milled-Spokes-Red-Tint_8-lug_0001.png",
  },
  {
    id: "method-race",
    name: "Method Race",
    category: "wheels",
    since: "2009",
    image:
      "https://storage.googleapis.com/autosync-wheels/Method/MR803_GTML_Gloss_Titanium_Machined-Lip_8-lug_0001.png",
  },
  {
    id: "raceline",
    name: "Raceline",
    category: "wheels",
    since: "1978",
    image:
      "https://storage.googleapis.com/autosync-wheels/Raceline/Stryker_954M_Satin_Black_Milled-Dimples_8-lug_0001.png",
  },
  {
    id: "lock-offroad",
    name: "Lock Offroad",
    category: "wheels",
    since: "2018",
    image:
      "https://storage.googleapis.com/autosync-wheels/Lock_Offroad/Krawler_BRZ_Matte_Bronze_Matte-Black-Ring_8-lug_0001.png",
  },
  {
    id: "4play",
    name: "4PLAY",
    category: "wheels",
    since: "2012",
    image:
      "https://storage.googleapis.com/autosync-wheels/4PLAY/4P70_BB_Brushed_Black_0001.png",
  },
  {
    id: "michelin",
    name: "Michelin",
    category: "tires",
    since: "1889",
    image:
      "https://xdcuvkcijssmazxwewxe.supabase.co/storage/v1/object/public/blog-images/michelin/ltx/LTX%20.jpg",
  },
  {
    id: "hercules",
    name: "Hercules",
    category: "tires",
    since: "1952",
    image:
      "https://xdcuvkcijssmazxwewxe.supabase.co/storage/v1/object/public/blog-images/hercules/terra-trac-cross-v-aw/terra-trac-cross-v-aw-3ql-motiv-align-429-1180x1180.webp",
  },
  {
    id: "rovelo",
    name: "Rovelo",
    category: "tires",
    since: "2003",
    image:
      "https://xdcuvkcijssmazxwewxe.supabase.co/storage/v1/object/public/blog-images/rovelo/ridgetrak-r-t-rt01/rovelo-ridgetrak-a-t-ii.webp",
  },
  {
    id: "warn",
    name: "Warn",
    category: "accessories",
    since: "1948",
    image:
      "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "rough-country",
    name: "Rough Country",
    category: "accessories",
    since: "1974",
    image:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "hi-lift",
    name: "Hi-Lift",
    category: "accessories",
    since: "1905",
    image:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1600&q=80",
  },
];

export const vehicleYears = Array.from({ length: 30 }, (_, i) =>
  String(2026 - i)
);

export const vehicleMakes = [
  "Chevrolet",
  "Dodge",
  "Ford",
  "Freightliner",
  "GMC",
  "International",
  "Isuzu",
  "Jeep",
  "Kenworth",
  "Nissan",
  "Peterbilt",
  "RAM",
  "Toyota",
  "Volvo",
];

export const vehicleModels: Record<string, string[]> = {
  Ford: ["F-150", "F-250 Super Duty", "F-350 Super Duty", "F-450", "F-550", "Super Duty Dually", "Raptor"],
  RAM: ["1500", "2500", "3500", "3500 Dually", "4500", "5500"],
  Chevrolet: ["Silverado 1500", "Silverado 2500HD", "Silverado 3500HD", "Silverado 3500 Dually"],
  GMC: ["Sierra 1500", "Sierra 2500HD", "Sierra 3500HD", "Sierra 3500 Dually"],
  Dodge: ["Ram 2500", "Ram 3500", "Dually"],
};

export const galleryImages = [
  "https://storage.googleapis.com/autosync-wheels/Vision/Razor_363_Gloss_Black_Milled-Spokes-Red-Tint_8-lug_0001.png",
  "https://storage.googleapis.com/autosync-wheels/Method/MR803_GTML_Gloss_Titanium_Machined-Lip_8-lug_0001.png",
  "https://storage.googleapis.com/autosync-wheels/Raceline/Stryker_954M_Satin_Black_Milled-Dimples_8-lug_0001.png",
  "https://storage.googleapis.com/autosync-wheels/Lock_Offroad/Krawler_BRZ_Matte_Bronze_Matte-Black-Ring_8-lug_0001.png",
  "https://storage.googleapis.com/autosync-wheels/Vision/Spyder_361_Satin_Black_8-lug_0001.png",
  "https://storage.googleapis.com/autosync-wheels/4PLAY/4P70_BB_Brushed_Black_0001.png",
  "https://storage.googleapis.com/autosync-wheels/Method/MR802_DBM_Double-Black_Milled_8-lug_0001.png",
  "https://storage.googleapis.com/autosync-wheels/Lock_Offroad/Matrix_MB_Matte_Black_Matte-Black-Ring_8-lug_0001.png",
  "https://xdcuvkcijssmazxwewxe.supabase.co/storage/v1/object/public/blog-images/michelin/ltx/LTX%20.jpg",
  "https://xdcuvkcijssmazxwewxe.supabase.co/storage/v1/object/public/blog-images/michelin/agilis/AGILIS.jpeg",
  "https://storage.googleapis.com/autosync-wheels/Vision/Razor_363_Chrome_8-lug_0001.png",
  "https://storage.googleapis.com/autosync-wheels/Raceline/Rogue_958T_Titanium_8-lug_0001.png",
];

export const heroImage =
  "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=2400&q=90";

export const testimonials = [
  {
    id: "t1",
    quote:
      "Been running Lone Star wheels on our fleet for 8 years. Nothing else even comes close for the money. And Larry over in service? A dang saint.",
    name: "Dwayne R.",
    role: "Owner · Rio Grande Hauling",
    location: "San Antonio, TX",
    rating: 5,
  },
  {
    id: "t2",
    quote:
      "Ordered a set of 22\" Method MR803s and a set of Michelin Defenders for my F-350 Wednesday afternoon — showed up at my shop Friday morning. That's Texas service.",
    name: "Marcus T.",
    role: "Ranch Manager",
    location: "Lubbock, TX",
    rating: 5,
  },
  {
    id: "t3",
    quote:
      "My husband's had the same Hi-Lift jack from Lone Star for 22 years. It's been through 3 trucks and 40 flats. American-made ain't a slogan here.",
    name: "Terri J.",
    role: "Repeat Customer",
    location: "Amarillo, TX",
    rating: 5,
  },
];

export const buildShowcase = [
  {
    id: "b1",
    title: "F-450 Dually · Vision Razor 363",
    subtitle: "24×12 Gloss Black · Michelin Defender LTX",
    image:
      "https://storage.googleapis.com/autosync-wheels/Vision/Razor_363_Gloss_Black_Milled-Spokes-Red-Tint_8-lug_0001.png",
  },
  {
    id: "b2",
    title: "Silverado 2500HD · Method MR803",
    subtitle: "22×10 Titanium · Michelin Agilis",
    image:
      "https://storage.googleapis.com/autosync-wheels/Method/MR803_GTML_Gloss_Titanium_Machined-Lip_8-lug_0001.png",
  },
  {
    id: "b3",
    title: "Ram 3500 Dually · Raceline Stryker",
    subtitle: "22×10 Satin Black · Rovelo Ridgetrak",
    image:
      "https://storage.googleapis.com/autosync-wheels/Raceline/Stryker_954M_Satin_Black_Milled-Dimples_8-lug_0001.png",
  },
];
