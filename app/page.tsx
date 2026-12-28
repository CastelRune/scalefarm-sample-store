import Link from "next/link";
import { price, products } from "@/lib/shop";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div>
          <h1>Coffee roasted the week you drink it</h1>
          <p>Three coffees, roasted in small batches and sent the same week.</p>
          <Link className="button" href="/products/morning-blend">
            Try the Morning Blend
          </Link>
        </div>
        <img src="/products/beans.svg" alt="Roasted beans, seen from above" />
      </section>
      <h2>Our coffees</h2>
      <div className="grid">
        {products.map((product) => (
          <Link key={product.id} href={`/products/${product.id}`} className="card">
            <strong>{product.name}</strong>
            <span>{product.notes}</span>
            <span className="price">{price(product.priceCents)}</span>
          </Link>
        ))}
      </div>
    </>
  );
}
