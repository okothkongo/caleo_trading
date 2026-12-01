import type { CategorySlug } from "./categories";

export type Variant = { size: string; price: number; compareAt?: number };
export type ProductTag = "top-pick" | "new" | "offer";

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: CategorySlug;
  abv?: number;
  origin: string;
  variants: Variant[];
  tags: ProductTag[];
  description: string;
  /** Real product photo in /public; falls back to the category placeholder. */
  image?: string;
  /** CSS object-position used to frame the bottle when the photo is cropped. */
  imagePosition?: string;
  /** Zoom into one part of a shared photo: x/y are the 0–1 point to centre (within the cropped frame). */
  imageFocus?: { x: number; y: number; zoom: number };
};

type Seed = Omit<Product, "id" | "slug" | "description"> & { description?: string };

const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'\u2019]/g, "").replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const seeds: Seed[] = [
  // Whisky
  { name: "Johnnie Walker Black Label", brand: "Johnnie Walker", category: "whisky", abv: 40, origin: "Scotland", tags: ["top-pick"], variants: [{ size: "750 ml", price: 4500 }, { size: "1 L", price: 4999 }] },
  { name: "Jameson Irish Whiskey", brand: "Jameson", category: "whisky", abv: 40, origin: "Ireland", tags: ["top-pick", "offer"], variants: [{ size: "750 ml", price: 3200, compareAt: 3500 }, { size: "1 L", price: 3999 }] },
  { name: "Jack Daniel's Old No. 7", brand: "Jack Daniel's", category: "whisky", abv: 40, origin: "USA", tags: ["top-pick"], image: "/images/photos/jack-daniels.jpg", imagePosition: "30% 50%", variants: [{ size: "700 ml", price: 4500 }, { size: "1 L", price: 4999 }, { size: "3 L", price: 19999 }] },
  { name: "Glenfiddich 12 Year Old", brand: "Glenfiddich", category: "whisky", abv: 40, origin: "Scotland", tags: ["new"], variants: [{ size: "750 ml", price: 7999 }] },
  { name: "Singleton 12 Year Old", brand: "Singleton", category: "whisky", abv: 40, origin: "Scotland", tags: ["offer"], variants: [{ size: "750 ml", price: 5999, compareAt: 6800 }] },
  { name: "Monkey Shoulder", brand: "Monkey Shoulder", category: "whisky", abv: 40, origin: "Scotland", tags: ["top-pick"], image: "/images/photos/monkey-shoulder.jpg", imagePosition: "78% 50%", variants: [{ size: "700 ml", price: 5499 }] },
  { name: "Glenmorangie 13 Year Old Cognac Cask Finish", brand: "Glenmorangie", category: "whisky", abv: 46, origin: "Scotland", tags: ["new", "top-pick"], image: "/images/photos/glenmorangie-13-cognac-cask.jpg", imagePosition: "22% 50%", variants: [{ size: "700 ml", price: 12999 }], description: "A Highland single malt from Glenmorangie's Barrel Select Release, finished in cognac casks for 13 years. Rich honey, orange and toasted almond, non chill-filtered at 46% ABV." },
  { name: "Nikka Days", brand: "Nikka", category: "whisky", abv: 40, origin: "Japan", tags: ["new"], variants: [{ size: "700 ml", price: 8999 }] },
  // Gin
  { name: "Gordon's London Dry Gin", brand: "Gordon's", category: "gin", abv: 37.5, origin: "England", tags: ["offer"], variants: [{ size: "750 ml", price: 2499, compareAt: 2799 }] },
  { name: "Tanqueray London Dry", brand: "Tanqueray", category: "gin", abv: 43.1, origin: "Scotland", tags: ["top-pick"], variants: [{ size: "750 ml", price: 3499 }, { size: "1 L", price: 4299 }] },
  { name: "Hendrick's Gin", brand: "Hendrick's", category: "gin", abv: 41.4, origin: "Scotland", tags: [], variants: [{ size: "700 ml", price: 5999 }] },
  { name: "Bombay Sapphire", brand: "Bombay", category: "gin", abv: 40, origin: "England", tags: ["new"], variants: [{ size: "750 ml", price: 3299 }] },
  // Vodka
  { name: "Smirnoff Red", brand: "Smirnoff", category: "vodka", abv: 37.5, origin: "UK", tags: ["offer"], variants: [{ size: "750 ml", price: 1899, compareAt: 2199 }, { size: "1 L", price: 2499 }] },
  { name: "Absolut Vodka", brand: "Absolut", category: "vodka", abv: 40, origin: "Sweden", tags: ["top-pick"], variants: [{ size: "750 ml", price: 2899 }, { size: "1 L", price: 3499 }] },
  { name: "Ciroc Vodka", brand: "Ciroc", category: "vodka", abv: 40, origin: "France", tags: [], variants: [{ size: "750 ml", price: 5499 }] },
  { name: "Grey Goose", brand: "Grey Goose", category: "vodka", abv: 40, origin: "France", tags: ["new"], variants: [{ size: "750 ml", price: 6999 }] },
  // Rum
  { name: "Captain Morgan Spiced Gold", brand: "Captain Morgan", category: "rum", abv: 35, origin: "Jamaica", tags: ["top-pick"], variants: [{ size: "750 ml", price: 2299 }] },
  { name: "Bacardi Carta Blanca", brand: "Bacardi", category: "rum", abv: 37.5, origin: "Puerto Rico", tags: ["offer"], variants: [{ size: "750 ml", price: 1999, compareAt: 2400 }] },
  { name: "Kraken Black Spiced", brand: "Kraken", category: "rum", abv: 40, origin: "Trinidad", tags: [], variants: [{ size: "700 ml", price: 3999 }] },
  // Tequila
  { name: "Don Julio Blanco", brand: "Don Julio", category: "tequila", abv: 38, origin: "Mexico", tags: ["top-pick"], variants: [{ size: "750 ml", price: 8999 }] },
  { name: "Jose Cuervo Especial Gold", brand: "Jose Cuervo", category: "tequila", abv: 38, origin: "Mexico", tags: ["offer"], variants: [{ size: "750 ml", price: 2999, compareAt: 3400 }] },
  { name: "Patrón Silver", brand: "Patrón", category: "tequila", abv: 40, origin: "Mexico", tags: ["new"], variants: [{ size: "750 ml", price: 7999 }] },
  // Cognac & brandy
  { name: "Hennessy VS", brand: "Hennessy", category: "cognac-brandy", abv: 40, origin: "France", tags: ["top-pick"], variants: [{ size: "700 ml", price: 5999 }, { size: "1 L", price: 7999 }] },
  { name: "Martell VSOP", brand: "Martell", category: "cognac-brandy", abv: 40, origin: "France", tags: ["new"], variants: [{ size: "700 ml", price: 9500 }] },
  { name: "Rémy Martin VSOP", brand: "Rémy Martin", category: "cognac-brandy", abv: 40, origin: "France", tags: [], variants: [{ size: "700 ml", price: 8999 }] },
  { name: "Viceroy 5 Year Old Brandy", brand: "Viceroy", category: "cognac-brandy", abv: 43, origin: "South Africa", tags: ["offer"], variants: [{ size: "750 ml", price: 1799, compareAt: 2100 }] },
  // Wine
  { name: "4th Street Sweet Rosé", brand: "4th Street", category: "wine", abv: 7.5, origin: "South Africa", tags: ["top-pick", "offer"], image: "/images/photos/4th-street-wines.jpg", imagePosition: "0% 50%", imageFocus: { x: 0.29, y: 0.45, zoom: 1.45 }, variants: [{ size: "750 ml", price: 1499, compareAt: 1799 }, { size: "5 L", price: 4999 }] },
  { name: "4th Street Sweet Red", brand: "4th Street", category: "wine", abv: 7.5, origin: "South Africa", tags: ["top-pick"], image: "/images/photos/4th-street-wines.jpg", imagePosition: "50% 50%", imageFocus: { x: 0.5, y: 0.45, zoom: 1.45 }, variants: [{ size: "750 ml", price: 1499 }, { size: "5 L", price: 4999 }] },
  { name: "4th Street Sweet White", brand: "4th Street", category: "wine", abv: 7.5, origin: "South Africa", tags: ["new"], image: "/images/photos/4th-street-wines.jpg", imagePosition: "100% 50%", imageFocus: { x: 0.72, y: 0.45, zoom: 1.45 }, variants: [{ size: "750 ml", price: 1499 }, { size: "5 L", price: 4999 }] },
  { name: "Rosso Nobile Marzipan", brand: "Rosso Nobile", category: "wine", abv: 10, origin: "Germany", tags: ["new", "offer"], image: "/images/photos/rosso-nobile-marzipan.jpg", imagePosition: "50% 50%", variants: [{ size: "750 ml", price: 1899, compareAt: 2199 }], description: "A smooth, sweet red wine infused with marzipan almond flavour. Serve slightly chilled or warmed — a crowd favourite for dessert and gifting." },
  { name: "Nederburg Cabernet Sauvignon", brand: "Nederburg", category: "wine", abv: 13.5, origin: "South Africa", tags: [], variants: [{ size: "750 ml", price: 1899 }] },
  { name: "Casillero del Diablo Merlot", brand: "Concha y Toro", category: "wine", abv: 13.5, origin: "Chile", tags: ["new"], variants: [{ size: "750 ml", price: 2199 }] },
  { name: "Star of Africa Pinotage", brand: "Star of Africa", category: "wine", abv: 13, origin: "South Africa", tags: ["offer"], variants: [{ size: "750 ml", price: 1450, compareAt: 1650 }] },
  { name: "Vina Maipo Sweet Moscato", brand: "Viña Maipo", category: "wine", abv: 7.5, origin: "Chile", tags: [], variants: [{ size: "750 ml", price: 1100 }] },
  // Champagne
  { name: "Moët & Chandon Impérial Brut", brand: "Moët & Chandon", category: "champagne", abv: 12, origin: "France", tags: ["top-pick"], variants: [{ size: "750 ml", price: 13999 }] },
  { name: "Veuve Clicquot Brut", brand: "Veuve Clicquot", category: "champagne", abv: 12, origin: "France", tags: [], variants: [{ size: "750 ml", price: 16000 }] },
  { name: "Zuccolo Prosecco Extra Dry", brand: "Zuccolo", category: "champagne", abv: 11, origin: "Italy", tags: ["new"], variants: [{ size: "750 ml", price: 2000 }] },
  // Liqueur
  { name: "Baileys Original Irish Cream", brand: "Baileys", category: "liqueur", abv: 17, origin: "Ireland", tags: ["top-pick"], variants: [{ size: "750 ml", price: 2999 }, { size: "1 L", price: 3699 }] },
  { name: "Amarula Cream", brand: "Amarula", category: "liqueur", abv: 17, origin: "South Africa", tags: ["offer"], variants: [{ size: "750 ml", price: 2399, compareAt: 2700 }] },
  { name: "Jägermeister", brand: "Jägermeister", category: "liqueur", abv: 35, origin: "Germany", tags: ["top-pick"], image: "/images/photos/jagermeister.jpg", imagePosition: "78% 50%", variants: [{ size: "700 ml", price: 3499 }] },
  // Beer & cider
  { name: "Tusker Lager (6-pack cans)", brand: "Tusker", category: "beer-cider", abv: 4.2, origin: "Kenya", tags: ["top-pick"], variants: [{ size: "6 × 500 ml", price: 1399 }] },
  { name: "Heineken (6-pack cans)", brand: "Heineken", category: "beer-cider", abv: 5, origin: "Netherlands", tags: ["offer"], variants: [{ size: "6 × 330 ml", price: 1599, compareAt: 1799 }] },
  { name: "Guinness Foreign Extra Stout (6-pack)", brand: "Guinness", category: "beer-cider", abv: 7.5, origin: "Ireland", tags: [], variants: [{ size: "6 × 500 ml", price: 1599 }] },
  { name: "Savanna Dry Cider (6-pack)", brand: "Savanna", category: "beer-cider", abv: 6, origin: "South Africa", tags: ["new"], variants: [{ size: "6 × 330 ml", price: 1799 }] },
  // Soft drinks
  { name: "Schweppes Tonic Water", brand: "Schweppes", category: "soft-drinks", origin: "Kenya", tags: [], variants: [{ size: "500 ml", price: 100 }, { size: "6 × 500 ml", price: 560 }] },
  { name: "Red Bull Energy Drink", brand: "Red Bull", category: "soft-drinks", origin: "Austria", tags: ["top-pick"], variants: [{ size: "250 ml", price: 250 }, { size: "24 × 250 ml", price: 5600 }] },
  { name: "Coca-Cola Zero", brand: "Coca-Cola", category: "soft-drinks", origin: "Kenya", tags: [], variants: [{ size: "500 ml", price: 80 }] },
  // Gifts
  { name: "Whisky Lovers Gift Hamper", brand: "Caleot", category: "gifts", origin: "Kenya", tags: ["new"], variants: [{ size: "Hamper", price: 12999 }], description: "Johnnie Walker Black Label 750 ml, two crystal tumblers, premium chocolates and a hand-tied gift box." },
  { name: "Celebration Bubbly Box", brand: "Caleot", category: "gifts", origin: "Kenya", tags: ["offer"], variants: [{ size: "Gift box", price: 17999, compareAt: 19999 }], description: "Moët & Chandon Impérial Brut with two flutes and a box of truffles, ready to gift." },
];

const describe = (s: Seed) =>
  s.description ??
  `${s.name} from ${s.origin}${s.abv ? ` (${s.abv}% ABV)` : ""}. 100% genuine stock sourced from authorised distributors and delivered chilled or at room temperature across Nairobi.`;

export const products: Product[] = seeds.map((s, i) => ({
  ...s,
  id: String(i + 1),
  slug: slugify(s.name),
  description: describe(s),
}));

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productsByCategory = (slug: string) => products.filter((p) => p.category === slug);
export const productsByTag = (tag: ProductTag) => products.filter((p) => p.tags.includes(tag));
export const productImage = (p: { category: string; image?: string }) => p.image ?? `/images/products/${p.category}.svg`;
export const isPlaceholderImage = (src: string) => src.endsWith(".svg");

export const minPrice = (p: Product) => Math.min(...p.variants.map((v) => v.price));
export const brands = Array.from(new Set(products.map((p) => p.brand))).sort();

export function searchProducts(q: string) {
  const term = q.trim().toLowerCase();
  if (!term) return [];
  return products.filter((p) =>
    [p.name, p.brand, p.category, p.origin].some((f) => f.toLowerCase().includes(term)),
  );
}

export function sortProducts(list: Product[], sort: string) {
  const out = [...list];
  switch (sort) {
    case "new":
      return out.sort((a, b) => Number(b.tags.includes("new")) - Number(a.tags.includes("new")));
    case "price-asc":
      return out.sort((a, b) => minPrice(a) - minPrice(b));
    case "price-desc":
      return out.sort((a, b) => minPrice(b) - minPrice(a));
    case "name":
      return out.sort((a, b) => a.name.localeCompare(b.name));
    default:
      return out.sort((a, b) => Number(b.tags.includes("top-pick")) - Number(a.tags.includes("top-pick")));
  }
}
