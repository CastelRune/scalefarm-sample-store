"use client";

import Link from "next/link";
import { capture } from "@/components/analytics";
import { price, type Plan } from "@/lib/shop";

/** The coffee plans side by side. */
export function PlanTable({ plans }: { plans: Plan[] }) {
  return (
    <div className="plans">
      {plans.map((plan) => (
        <section key={plan.id} className="card" aria-labelledby={`plan-${plan.id}`}>
          <h2 id={`plan-${plan.id}`}>{plan.name}</h2>
          <p className="price">{price(plan.priceCents)} a month</p>
          <ul>
            <li>
              {plan.bags} {plan.bags === 1 ? "bag" : "bags"} of 250 g
            </li>
            <li>{plan.suits}</li>
            <li>Roasted the week it leaves</li>
          </ul>
          <Link
            className="button"
            href={`/checkout?plan=${plan.id}`}
            onClick={() => capture("plan_selected", { plan_id: plan.id })}
          >
            Choose {plan.name}
          </Link>
        </section>
      ))}
    </div>
  );
}
