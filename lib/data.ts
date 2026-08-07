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
  tags?: ("new" | "sale" | "forged" | "in-stock")[];
  category: "luxury" | "performance" | "off-road" | "truck";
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
  type: "all-season" | "performance" | "off-road" | "touring";
};

export type Brand = {
  id: string;
  name: string;
  category: "wheels" | "tires";
  logo?: string;
  image: string;
};

/* NOTE: All imagery uses realistic photography from Unsplash.
   Keep these curated & swap easily by editing this file. */

export const wheels: Wheel[] = [
  {
    id: "hf5-bronze",
    brand: "Vossen",
    model: "HF-5",
    finish: "Satin Bronze",
    size: "20\"",
    price: 489,
    rating: 4.9,
    reviews: 214,
    image:
      "https://images.unsplash.com/photo-1626668893632-6f3a4466d109?auto=format&fit=crop&w=1400&q=80",
    tags: ["new", "in-stock"],
    category: "luxury",
  },
  {
    id: "cf1-carbon",
    brand: "Rotiform",
    model: "CF-1",
    finish: "Forged Carbon",
    size: "21\"",
    price: 1250,
    rating: 5.0,
    reviews: 88,
    image:
      "https://images.unsplash.com/photo-1611821064430-0d40291d0f0b?auto=format&fit=crop&w=1400&q=80",
    tags: ["forged", "new"],
    category: "performance",
  },
  {
    id: "kmc-shift",
    brand: "KMC",
    model: "Shift",
    finish: "Matte Black",
    size: "20\"",
    price: 329,
    rating: 4.7,
    reviews: 512,
    image:
      "https://images.unsplash.com/photo-1544378730-6d7166b8d1f3?auto=format&fit=crop&w=1400&q=80",
    tags: ["in-stock"],
    category: "off-road",
  },
  {
    id: "fuel-rebel",
    brand: "Fuel",
    model: "Rebel",
    finish: "Anthracite",
    size: "22\"",
    price: 419,
    rating: 4.8,
    reviews: 341,
    image:
      "https://images.unsplash.com/photo-1626668893632-6f3a4466d109?auto=format&fit=crop&w=1400&q=80",
    tags: ["sale"],
    category: "truck",
  },
  {
    id: "hre-p101",
    brand: "HRE",
    model: "P101",
    finish: "Brushed Titanium",
    size: "21\"",
    price: 1890,
    rating: 5.0,
    reviews: 62,
    image:
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1400&q=80",
    tags: ["forged"],
    category: "luxury",
  },
  {
    id: "adv-1",
    brand: "ADV.1",
    model: "5.0 MV2",
    finish: "Gloss Black",
    size: "22\"",
    price: 2150,
    rating: 4.9,
    reviews: 41,
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80",
    tags: ["forged", "new"],
    category: "performance",
  },
  {
    id: "bbs-lm",
    brand: "BBS",
    model: "LM",
    finish: "Diamond Cut",
    size: "19\"",
    price: 985,
    rating: 4.9,
    reviews: 178,
    image:
      "https://images.unsplash.com/photo-1611462985358-60d3498e0364?auto=format&fit=crop&w=1400&q=80",
    tags: ["in-stock"],
    category: "performance",
  },
  {
    id: "method-race",
    brand: "Method",
    model: "MR305 NV",
    finish: "Bronze",
    size: "17\"",
    price: 289,
    rating: 4.8,
    reviews: 620,
    image:
      "https://images.unsplash.com/photo-1544378730-6d7166b8d1f3?auto=format&fit=crop&w=1400&q=80",
    tags: ["sale", "in-stock"],
    category: "off-road",
  },
];

export const tires: Tire[] = [
  {
    id: "mich-ps4s",
    brand: "Michelin",
    model: "Pilot Sport 4S",
    size: "245/40R19",
    price: 349,
    rating: 4.9,
    reviews: 812,
    image:
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1400&q=80",
    type: "performance",
  },
  {
    id: "bfg-ko2",
    brand: "BFGoodrich",
    model: "All-Terrain T/A KO2",
    size: "285/70R17",
    price: 289,
    rating: 4.8,
    reviews: 1420,
    image:
      "https://images.unsplash.com/photo-1600661653561-629509216d81?auto=format&fit=crop&w=1400&q=80",
    type: "off-road",
  },
  {
    id: "cont-dws06",
    brand: "Continental",
    model: "ExtremeContact DWS06",
    size: "235/45R18",
    price: 219,
    rating: 4.7,
    reviews: 950,
    image:
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1400&q=80",
    type: "all-season",
  },
  {
    id: "pirelli-pz4",
    brand: "Pirelli",
    model: "P Zero PZ4",
    size: "255/35R20",
    price: 419,
    rating: 4.8,
    reviews: 388,
    image:
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1400&q=80",
    type: "performance",
  },
  {
    id: "toyo-open",
    brand: "Toyo",
    model: "Open Country R/T",
    size: "35x12.5R20",
    price: 379,
    rating: 4.9,
    reviews: 610,
    image:
      "https://images.unsplash.com/photo-1600661653561-629509216d81?auto=format&fit=crop&w=1400&q=80",
    type: "off-road",
  },
  {
    id: "yoko-advan",
    brand: "Yokohama",
    model: "Advan Sport V107",
    size: "245/35R21",
    price: 389,
    rating: 4.9,
    reviews: 142,
    image:
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1400&q=80",
    type: "performance",
  },
];

export const brands: Brand[] = [
  {
    id: "vossen",
    name: "Vossen",
    category: "wheels",
    image:
      "https://images.unsplash.com/photo-1611821064430-0d40291d0f0b?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "hre",
    name: "HRE",
    category: "wheels",
    image:
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "rotiform",
    name: "Rotiform",
    category: "wheels",
    image:
      "https://images.unsplash.com/photo-1611462985358-60d3498e0364?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "bbs",
    name: "BBS",
    category: "wheels",
    image:
      "https://images.unsplash.com/photo-1626668893632-6f3a4466d109?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "fuel",
    name: "Fuel Off-Road",
    category: "wheels",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "method",
    name: "Method Race",
    category: "wheels",
    image:
      "https://images.unsplash.com/photo-1544378730-6d7166b8d1f3?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "michelin",
    name: "Michelin",
    category: "tires",
    image:
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "pirelli",
    name: "Pirelli",
    category: "tires",
    image:
      "https://images.unsplash.com/photo-1600661653561-629509216d81?auto=format&fit=crop&w=1600&q=80",
  },
];

export const vehicleYears = Array.from({ length: 20 }, (_, i) =>
  String(2026 - i)
);

export const vehicleMakes = [
  "Audi",
  "BMW",
  "Chevrolet",
  "Dodge",
  "Ford",
  "GMC",
  "Honda",
  "Jeep",
  "Lexus",
  "Mercedes-Benz",
  "Nissan",
  "Porsche",
  "RAM",
  "Subaru",
  "Tesla",
  "Toyota",
];

export const vehicleModels: Record<string, string[]> = {
  Ford: ["F-150", "Mustang", "Bronco", "Raptor", "Explorer"],
  BMW: ["M3", "M4", "X5 M", "M5", "i8"],
  Porsche: ["911", "Cayenne", "Panamera", "Taycan", "Macan"],
  Toyota: ["Tacoma", "Tundra", "4Runner", "Supra", "GR86"],
  Tesla: ["Model 3", "Model S", "Model Y", "Model X", "Cybertruck"],
};

export const galleryImages = [
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1544378730-6d7166b8d1f3?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1611462985358-60d3498e0364?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1600661653561-629509216d81?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1626668893632-6f3a4466d109?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1611821064430-0d40291d0f0b?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1600&q=80",
];

export const heroPoster =
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2400&q=90";

export const heroVideo =
  "https://cdn.coverr.co/videos/coverr-a-black-car-driving-through-a-city-at-night-1571/1080p.mp4";

export const lifestyleImage =
  "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=2400&q=90";

export const customerBuilds = [
  {
    id: "b1",
    title: "911 GT3 · HRE P101",
    subtitle: "Aventurine Green · Track Ready",
    image:
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "b2",
    title: "F-150 Raptor · Fuel Rebel",
    subtitle: "Anthracite · 37\" Terrain",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "b3",
    title: "M4 Competition · Vossen HF-5",
    subtitle: "Satin Bronze · Street Tune",
    image:
      "https://images.unsplash.com/photo-1611462985358-60d3498e0364?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "b4",
    title: "Cybertruck · Method Race",
    subtitle: "Titanium · Overland Package",
    image:
      "https://images.unsplash.com/photo-1544378730-6d7166b8d1f3?auto=format&fit=crop&w=1600&q=80",
  },
];
