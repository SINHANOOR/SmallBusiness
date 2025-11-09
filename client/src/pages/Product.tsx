import { useState } from "react";
import Navbar from "@/components/Navbar";
import ProductGallery from "@/components/ProductGallery";
import ProductDetails from "@/components/ProductDetails";
import CustomizationOptions from "@/components/CustomizationOptions";
import Footer from "@/components/Footer";
import CartSidebar from "@/components/CartSidebar";
import mainImage from "@assets/generated_images/Main_product_white_background_df4ffdb9.png";
import detailImage from "@assets/generated_images/Detail_stitching_close-up_642297d8.png";
import buckleImage from "@assets/generated_images/Buckle_mechanism_angle_view_1fca515f.png";
import sideImage from "@assets/generated_images/Side_profile_thickness_view_fb1e208f.png";

export default function Product() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItemCount, setCartItemCount] = useState(0);

  const productImages = [mainImage, detailImage, buckleImage, sideImage];

  const mockCartItems = cartItemCount > 0 ? [
    {
      id: "1",
      name: "Custom Watch Leather Belt",
      price: 89.99,
      quantity: cartItemCount,
      image: mainImage,
      customization: "Medium, Classic Brown"
    }
  ] : [];

  const handleAddToCart = () => {
    setCartItemCount(prev => prev + 1);
    console.log('Added to cart');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar 
        cartItemCount={cartItemCount}
        userRole={null}
        onCartClick={() => setIsCartOpen(true)}
      />

      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <ProductGallery images={productImages} />
          
          <div className="space-y-6">
            <ProductDetails
              name="Custom Watch Leather Belt"
              price={89.99}
              description="Handcrafted from premium Italian leather, our custom watch belt combines timeless elegance with modern functionality. Each piece is carefully crafted by skilled artisans, featuring reinforced stitching and polished hardware for lasting durability. Perfect for both casual and formal occasions."
              stock={24}
              category="Premium Leather"
              rating={4.8}
              reviewCount={127}
              onAddToCart={handleAddToCart}
              onBuyNow={() => console.log('Buy now')}
            />
            
            <CustomizationOptions />
          </div>
        </div>
      </main>

      <Footer />

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={mockCartItems}
        onRemoveItem={() => setCartItemCount(0)}
        onCheckout={() => console.log('Checkout')}
      />
    </div>
  );
}
