import type { Metadata } from "next";
import { PlanTable } from "@/components/plan-table";
import { plans } from "@/lib/shop";

export const metadata: Metadata = { title: "Coffee plans" };

export default function PricingPage() {
  return (
    <>
      <h1>Coffee plans</h1>
      <p>Fresh coffee every month. Change the size or stop whenever you want.</p>
      <PlanTable plans={plans} />
      <p className="muted">Delivery is included in every plan.</p>
    </>
  );
}
