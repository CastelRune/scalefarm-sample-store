import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout-form";
import { findPlan, findProduct, price, products } from "@/lib/shop";

export const metadata: Metadata = { title: "Checkout" };

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string; plan?: string }>;
}) {
  const query = await searchParams;
  const chosen = findPlan(query.plan) ?? findProduct(query.product) ?? products[0]!;
  return (
    <>
      <h1>Checkout</h1>
      <p>
        {chosen.name}, <strong>{price(chosen.priceCents)}</strong>
        {"bags" in chosen ? " a month" : null}
      </p>
      <CheckoutForm item={chosen.id} />
    </>
  );
}
