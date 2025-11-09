import { useState } from "react";
import { Card } from "@/components/ui/card";

interface ProductGalleryProps {
  images: string[];
}

export default function ProductGallery({ images }: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <div className="space-y-4">
      <Card className="overflow-hidden">
        <img
          src={images[selectedImage]}
          alt="Product main view"
          className="w-full h-[500px] object-cover"
          data-testid="img-product-main"
        />
      </Card>

      <div className="grid grid-cols-4 gap-4">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(index)}
            className={`rounded-md overflow-hidden hover-elevate active-elevate-2 ${
              selectedImage === index ? "ring-2 ring-primary" : ""
            }`}
            data-testid={`button-thumbnail-${index}`}
          >
            <img
              src={image}
              alt={`Product view ${index + 1}`}
              className="w-full h-24 object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
