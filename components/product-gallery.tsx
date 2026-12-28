"use client";

import { useState } from "react";
import { capture } from "@/components/analytics";

type Image = { src: string; alt: string };

/** The photos of a product: one large, the others to choose from. */
export function ProductGallery({ productId, images }: { productId: string; images: Image[] }) {
  const [shown, setShown] = useState(0);
  return (
    <div className="gallery">
      {images.map((image, index) => (
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          className={index === shown ? "photo" : "photo hidden"}
        />
      ))}
      <div className="thumbs">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            aria-label={`Show photo ${index + 1}`}
            aria-pressed={index === shown}
            onClick={() => {
              setShown(index);
              capture("product_photo_opened", { product_id: productId, position: index + 1 });
            }}
          >
            <img src={image.src} alt="" />
          </button>
        ))}
      </div>
    </div>
  );
}
