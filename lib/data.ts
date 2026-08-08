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

export const wheels: Wheel[] = [
  {
    id: "amer-force-independence",
    brand: "American Force",
    model: "Independence SS8",
    finish: "Polished Aluminum",
    size: "22×12",
    price: 649,
    rating: 4.9,
    reviews: 428,
    image:
      "https://images.unsplash.com/photo-1626668893632-6f3a4466d109?auto=format&fit=crop&w=1600&q=80",
    tags: ["usa", "bestseller", "in-stock"],
    category: "hd-pickup",
  },
  {
    id: "moto-metal-mo970",
    brand: "Moto Metal",
    model: "MO970",
    finish: "Gloss Black · Milled",
    size: "20×10",
    price: 359,
    rating: 4.8,
    reviews: 1240,
    image:
      "https://images.unsplash.com/photo-1544378730-6d7166b8d1f3?auto=format&fit=crop&w=1600&q=80",
    tags: ["bestseller", "in-stock"],
    category: "hd-pickup",
  },
  {
    id: "fuel-triton-dually",
    brand: "Fuel",
    model: "Triton Dually",
    finish: "Matte Anthracite",
    size: "22.5×8.25",
    price: 789,
    rating: 4.9,
    reviews: 312,
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    tags: ["new"],
    category: "dually",
  },
  {
    id: "alcoa-hd",
    brand: "Alcoa",
    model: "Ultra ONE HD",
    finish: "LvL ONE Polished",
    size: "22.5×8.25",
    price: 1189,
    rating: 5.0,
    reviews: 96,
    image:
      "https://images.unsplash.com/photo-1611462985358-60d3498e0364?auto=format&fit=crop&w=1600&q=80",
    tags: ["usa", "in-stock"],
    category: "commercial",
  },
  {
    id: "method-701",
    brand: "Method Race",
    model: "701 Bead Grip",
    finish: "Matte Black",
    size: "20×10",
    price: 449,
    rating: 4.9,
    reviews: 412,
    image:
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&q=80",
    tags: ["usa", "bestseller"],
    category: "off-road",
  },
  {
    id: "xd-820",
    brand: "XD Series",
    model: "XD820 Grenade",
    finish: "Satin Black · Milled",
    size: "20×10",
    price: 319,
    rating: 4.7,
    reviews: 890,
    image:
      "https://images.unsplash.com/photo-1611821064430-0d40291d0f0b?auto=format&fit=crop&w=1600&q=80",
    tags: ["sale", "in-stock"],
    category: "off-road",
  },
  {
    id: "amer-force-atlas",
    brand: "American Force",
    model: "Atlas 8H",
    finish: "Polished · 8-Lug",
    size: "24×14",
    price: 899,
    rating: 4.8,
    reviews: 214,
    image:
      "https://images.unsplash.com/photo-1626668893632-6f3a4466d109?auto=format&fit=crop&w=1600&q=80",
    tags: ["usa", "new"],
    category: "hd-pickup",
  },
  {
    id: "hostile-h108",
    brand: "Hostile",
    model: "H108 Sprocket",
    finish: "Blade Cut",
    size: "22×12",
    price: 429,
    rating: 4.8,
    reviews: 356,
    image:
      "https://images.unsplash.com/photo-1544378730-6d7166b8d1f3?auto=format&fit=crop&w=1600&q=80",
    tags: ["bestseller"],
    category: "off-road",
  },
];

export const tires: Tire[] = [
  {
    id: "bfg-ko3",
    brand: "BFGoodrich",
    model: "All-Terrain T/A KO3",
    size: "LT285/70R17",
    price: 319,
    rating: 4.9,
    reviews: 2140,
    image:
      "https://images.unsplash.com/photo-1600661653561-629509216d81?auto=format&fit=crop&w=1600&q=80",
    type: "all-terrain",
  },
  {
    id: "toyo-mt",
    brand: "Toyo",
    model: "Open Country M/T",
    size: "35×12.50R20",
    price: 389,
    rating: 4.9,
    reviews: 1120,
    image:
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1600&q=80",
    type: "mud-terrain",
  },
  {
    id: "mich-defender-ltx",
    brand: "Michelin",
    model: "Defender LTX M/S",
    size: "LT275/70R18",
    price: 299,
    rating: 4.9,
    reviews: 1856,
    image:
      "https://images.unsplash.com/photo-1600661653561-629509216d81?auto=format&fit=crop&w=1600&q=80",
    type: "highway",
  },
  {
    id: "cooper-stt-pro",
    brand: "Cooper",
    model: "Discoverer STT Pro",
    size: "37×13.50R20",
    price: 419,
    rating: 4.8,
    reviews: 780,
    image:
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1600&q=80",
    type: "mud-terrain",
  },
  {
    id: "goodyear-wrangler",
    brand: "Goodyear",
    model: "Wrangler DuraTrac",
    size: "LT285/75R16",
    price: 279,
    rating: 4.7,
    reviews: 1320,
    image:
      "https://images.unsplash.com/photo-1600661653561-629509216d81?auto=format&fit=crop&w=1600&q=80",
    type: "all-terrain",
  },
  {
    id: "cont-hsr",
    brand: "Continental",
    model: "HSR2 Regional Steer",
    size: "295/75R22.5",
    price: 489,
    rating: 4.8,
    reviews: 210,
    image:
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1600&q=80",
    type: "commercial",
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
    id: "american-force",
    name: "American Force",
    category: "wheels",
    since: "1998",
    image:
      "https://images.unsplash.com/photo-1626668893632-6f3a4466d109?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "moto-metal",
    name: "Moto Metal",
    category: "wheels",
    since: "2003",
    image:
      "https://images.unsplash.com/photo-1544378730-6d7166b8d1f3?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "method-race",
    name: "Method Race",
    category: "wheels",
    since: "2009",
    image:
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "fuel-offroad",
    name: "Fuel Off-Road",
    category: "wheels",
    since: "2009",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "alcoa",
    name: "Alcoa",
    category: "wheels",
    since: "1888",
    image:
      "https://images.unsplash.com/photo-1611462985358-60d3498e0364?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "xd-series",
    name: "XD Series",
    category: "wheels",
    since: "2005",
    image:
      "https://images.unsplash.com/photo-1611821064430-0d40291d0f0b?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "bfgoodrich",
    name: "BFGoodrich",
    category: "tires",
    since: "1870",
    image:
      "https://images.unsplash.com/photo-1600661653561-629509216d81?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "goodyear",
    name: "Goodyear",
    category: "tires",
    since: "1898",
    image:
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "toyo-tires",
    name: "Toyo",
    category: "tires",
    since: "1945",
    image:
      "https://images.unsplash.com/photo-1600661653561-629509216d81?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "cooper-tires",
    name: "Cooper",
    category: "tires",
    since: "1914",
    image:
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1600&q=80",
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
  "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1544378730-6d7166b8d1f3?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1600661653561-629509216d81?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1611462985358-60d3498e0364?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1626668893632-6f3a4466d109?auto=format&fit=crop&w=1600&q=80",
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
      "Ordered a lift kit and a set of Toyo M/Ts for my F-350 Wednesday afternoon — showed up at my shop Friday morning. That's Texas service.",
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
    title: "F-450 Dually · Ranch King Build",
    subtitle: "American Force Atlas 8H · Toyo M/T",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "b2",
    title: "Silverado 2500HD · Oil Field Rig",
    subtitle: "Moto Metal MO970 · BFG KO3",
    image:
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "b3",
    title: "Ram 3500 Dually · Fleet Package",
    subtitle: "Fuel Triton · Alcoa Polished",
    image:
      "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&w=1600&q=80",
  },
];
