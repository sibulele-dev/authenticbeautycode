"use client";

import Image from "next/image";
import { useState } from "react";

interface ProductImageGalleryProps {
  images: string[]; // Array of image URLs
}

export default function ProductImageGallery({
  images,
}: ProductImageGalleryProps) {
  const [mainImage, setMainImage] = useState(images[0] || "/placeholder.jpg"); // Placeholder if no images

  return (
    <div className="flex flex-col gap-4">
      {/* Main Image */}
      <div className="relative w-full aspect-square overflow-hidden rounded-lg shadow-md">
        <Image
          src={mainImage}
          alt="Product main image"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          style={{ objectFit: "contain" }} // Use contain to ensure the whole image is visible
          className="transition-transform duration-300 hover:scale-105"
        />
      </div>

      {/* Thumbnail Gallery (if more than one image) */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2">
          {images.map((img, index) => (
            <div
              key={index}
              className={`relative aspect-square cursor-pointer rounded-lg overflow-hidden border-2 ${
                mainImage === img ? "border-primary" : "border-transparent"
              } hover:border-primary transition-colors`}
              onClick={() => setMainImage(img)}
            >
              <Image
                src={img}
                alt={`Product thumbnail ${index + 1}`}
                fill
                sizes="(max-width: 768px) 25vw, (max-width: 1200px) 15vw, 10vw"
                style={{ objectFit: "contain" }}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
