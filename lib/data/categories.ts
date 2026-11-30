export type CategorySlug =
  | "whisky" | "gin" | "vodka" | "rum" | "tequila" | "cognac-brandy"
  | "wine" | "champagne" | "liqueur" | "beer-cider" | "soft-drinks" | "gifts";

export type Category = {
  slug: CategorySlug;
  name: string;
  blurb: string;
  /** bottle/liquid tint used by placeholder art */
  tint: string;
};

export const categories: Category[] = [
  { slug: "whisky", name: "Whisky", blurb: "Scotch, Irish, bourbon and Japanese whiskies.", tint: "#b8742a" },
  { slug: "gin", name: "Gin", blurb: "London dry, pink and botanical craft gins.", tint: "#7fb3a6" },
  { slug: "vodka", name: "Vodka", blurb: "Clean, smooth vodkas for neat sips and mixing.", tint: "#9fb6cf" },
  { slug: "rum", name: "Rum", blurb: "Spiced, dark and white rums from the Caribbean and beyond.", tint: "#8a4b22" },
  { slug: "tequila", name: "Tequila", blurb: "Blanco, reposado and añejo tequilas and mezcal.", tint: "#d6b45a" },
  { slug: "cognac-brandy", name: "Cognac & Brandy", blurb: "VS, VSOP and XO cognacs and fine brandies.", tint: "#9c4a1a" },
  { slug: "wine", name: "Wine", blurb: "Red, white and rosé wines from the world's best regions.", tint: "#7a1f3d" },
  { slug: "champagne", name: "Champagne", blurb: "Champagne, prosecco and sparkling wine for every celebration.", tint: "#e3c77b" },
  { slug: "liqueur", name: "Liqueur", blurb: "Cream, coffee, fruit and herbal liqueurs.", tint: "#c26b3a" },
  { slug: "beer-cider", name: "Beer & Cider", blurb: "Lagers, craft beers and crisp ciders.", tint: "#d99a2b" },
  { slug: "soft-drinks", name: "Soft Drinks", blurb: "Mixers, tonics, juices, water and energy drinks.", tint: "#3f8f5a" },
  { slug: "gifts", name: "Gifts", blurb: "Gift sets and hampers for every occasion.", tint: "#c9a24a" },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
