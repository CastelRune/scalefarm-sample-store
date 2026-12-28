"use client";

import { useState, type FormEvent } from "react";
import { capture } from "@/components/analytics";
import { placeOrder } from "@/app/checkout/actions";

/** Name, address and email, then the order. */
export function CheckoutForm({ item }: { item: string }) {
  const [errors, setErrors] = useState<string[]>([]);
  const [orderNumber, setOrderNumber] = useState<string | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = await placeOrder(new FormData(event.currentTarget));
    if (result.ok) {
      setOrderNumber(result.orderNumber);
      capture("order_completed", { item });
    } else {
      setErrors(Object.values(result.errors));
    }
  }

  if (orderNumber) {
    return (
      <p role="status">
        Thank you. Your order is <strong>{orderNumber}</strong>.
      </p>
    );
  }
  return (
    <form onSubmit={submit} className="card form" noValidate>
      {errors.length > 0 ? <p className="error">{errors.join(" ")}</p> : null}
      <input type="hidden" name="item" value={item} />
      <label>
        Full name
        <input name="name" autoComplete="name" />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" />
      </label>
      <label>
        Address
        <textarea name="address" rows={3} autoComplete="street-address" />
      </label>
      <button type="submit" className="button">
        Place my order
      </button>
    </form>
  );
}
