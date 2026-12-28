"use server";

export type OrderResult =
  | { ok: true; orderNumber: string }
  | { ok: false; errors: Partial<Record<"name" | "email" | "address", string>> };

const text = (data: FormData, name: string) => String(data.get(name) ?? "").trim();

/** Checks an order. This is a sample shop: nothing is charged, sent or kept. */
export async function placeOrder(data: FormData): Promise<OrderResult> {
  // What a payment provider usually takes.
  await new Promise((resolve) => setTimeout(resolve, 1500));
  const errors: Extract<OrderResult, { ok: false }>["errors"] = {};
  if (!text(data, "name")) errors.name = "Enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(text(data, "email"))) errors.email = "Enter a valid email address.";
  if (!text(data, "address")) errors.address = "Enter the address to deliver to.";
  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, orderNumber: `S-${Math.floor(10000 + Math.random() * 90000)}` };
}
