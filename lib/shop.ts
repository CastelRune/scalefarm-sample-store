export type Product = {
  id: string;
  name: string;
  notes: string;
  priceCents: number;
  images: { src: string; alt: string }[];
};

export type Plan = { id: string; name: string; bags: number; priceCents: number; suits: string };

const photos = (id: string, name: string) => [
  { src: `/products/${id}.svg`, alt: `A bag of ${name}` },
  { src: "/products/beans.svg", alt: "Roasted beans, seen from above" },
  { src: "/products/cup.svg", alt: "A cup of filter coffee" },
];

export const products: Product[] = [
  {
    id: "morning-blend",
    name: "Morning Blend",
    notes: "Cocoa and hazelnut. An easy cup, with or without milk.",
    priceCents: 1200,
    images: photos("morning-blend", "Morning Blend"),
  },
  {
    id: "high-valley",
    name: "High Valley",
    notes: "Red fruit and honey. Bright, best as a filter coffee.",
    priceCents: 1500,
    images: photos("high-valley", "High Valley"),
  },
  {
    id: "night-shift",
    name: "Night Shift",
    notes: "Decaffeinated. Caramel and toasted bread.",
    priceCents: 1300,
    images: photos("night-shift", "Night Shift"),
  },
];

export const plans: Plan[] = [
  { id: "solo", name: "Solo", bags: 1, priceCents: 1100, suits: "One cup a day" },
  { id: "duo", name: "Duo", bags: 2, priceCents: 2000, suits: "Two people, every morning" },
  { id: "office", name: "Office", bags: 6, priceCents: 5400, suits: "A small team" },
];

export const findProduct = (id: string | undefined) => products.find((one) => one.id === id);
export const findPlan = (id: string | undefined) => plans.find((one) => one.id === id);

export const price = (cents: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
