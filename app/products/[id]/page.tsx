import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/product-gallery";
import { findProduct, price, products } from "@/lib/shop";

type Props = { params: Promise<{ id: string }> };

export const generateStaticParams = () => products.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: findProduct((await params).id)?.name };
}

export default async function ProductPage({ params }: Props) {
  const product = findProduct((await params).id);
  if (!product) notFound();
  return (
    <div className="product">
      <ProductGallery productId={product.id} images={product.images} />
      <div>
        <h1>{product.name}</h1>
        <p>{product.notes}</p>
        <p className="price">{price(product.priceCents)}</p>
        <Link className="button" href={`/checkout?product=${product.id}`}>
          Buy a bag
        </Link>
      </div>
    </div>
  );
}
