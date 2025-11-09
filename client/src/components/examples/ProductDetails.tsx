import ProductDetails from '../ProductDetails';

export default function ProductDetailsExample() {
  return (
    <ProductDetails
      name="Custom Watch Leather Belt"
      price={89.99}
      description="Handcrafted from premium Italian leather, our custom watch belt combines timeless elegance with modern functionality. Each piece is carefully crafted by skilled artisans, featuring reinforced stitching and polished hardware for lasting durability."
      stock={24}
      category="Premium Leather"
      rating={4.8}
      reviewCount={127}
      onAddToCart={() => console.log('Added to cart')}
      onBuyNow={() => console.log('Buy now clicked')}
    />
  );
}
