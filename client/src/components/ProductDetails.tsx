import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, CreditCard, Star } from "lucide-react";
import { Separator } from "@/components/ui/separator";

interface ProductDetailsProps {
  name: string;
  price: number;
  description: string;
  stock: number;
  category: string;
  rating?: number;
  reviewCount?: number;
  onAddToCart?: () => void;
  onBuyNow?: () => void;
}

export default function ProductDetails({
  name,
  price,
  description,
  stock,
  category,
  rating = 4.8,
  reviewCount = 127,
  onAddToCart,
  onBuyNow,
}: ProductDetailsProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <CardTitle className="text-3xl mb-2" data-testid="text-product-name">{name}</CardTitle>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-primary text-primary" />
                <span className="font-semibold" data-testid="text-product-rating">{rating}</span>
              </div>
              <span className="text-sm text-muted-foreground" data-testid="text-review-count">
                ({reviewCount} reviews)
              </span>
              <Separator orientation="vertical" className="h-4" />
              <Badge variant="secondary" data-testid="badge-category">{category}</Badge>
            </div>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold" data-testid="text-product-price">${price.toFixed(2)}</div>
            <div className="text-sm text-muted-foreground mt-1">
              {stock > 0 ? (
                <span className="text-green-600 font-medium" data-testid="text-stock-available">
                  In Stock ({stock} available)
                </span>
              ) : (
                <span className="text-destructive font-medium" data-testid="text-stock-out">
                  Out of Stock
                </span>
              )}
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div>
          <h3 className="font-semibold mb-2">Description</h3>
          <p className="text-muted-foreground leading-relaxed" data-testid="text-product-description">
            {description}
          </p>
        </div>

        <Separator />

        <div className="flex gap-3 flex-wrap">
          <Button
            size="lg"
            className="flex-1 min-w-[200px]"
            onClick={onAddToCart}
            disabled={stock === 0}
            data-testid="button-add-to-cart"
          >
            <ShoppingCart className="mr-2 h-5 w-5" />
            Add to Cart
          </Button>
          <Button
            size="lg"
            variant="secondary"
            className="flex-1 min-w-[200px]"
            onClick={onBuyNow}
            disabled={stock === 0}
            data-testid="button-buy-now"
          >
            <CreditCard className="mr-2 h-5 w-5" />
            Buy Now
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
