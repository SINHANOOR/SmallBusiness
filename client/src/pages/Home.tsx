import { useState } from "react";
import { useLocation } from "wouter";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import EventBanner from "@/components/EventBanner";
import ProductHighlights from "@/components/ProductHighlights";
import Footer from "@/components/Footer";
import CartSidebar from "@/components/CartSidebar";
import mainImage from "@assets/generated_images/Main_product_white_background_df4ffdb9.png";

export default function Home() {
  const [, setLocation] = useLocation();
  const [isCartOpen, setIsCartOpen] = useState(false);

  const mockEvents = [
    { id: 1, title: "New Arrival", content: "Premium black leather collection now available", date: "2025-01-10" },
    { id: 2, title: "Sale", content: "15% off on all orders over $100", date: "2025-01-15" }
  ];

  const mockCartItems = [
    {
      id: "1",
      name: "Custom Watch Leather Belt",
      price: 89.99,
      quantity: 1,
      image: mainImage,
      customization: "Medium, Classic Brown"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar 
        cartItemCount={mockCartItems.length} 
        userRole="admin"
        onCartClick={() => setIsCartOpen(true)}
      />
      <EventBanner events={mockEvents} />
      
      <main>
        <HeroSection onShopNow={() => setLocation("/product")} />
        <ProductHighlights />
      </main>

      <Footer />

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={mockCartItems}
        onRemoveItem={(id) => console.log('Remove:', id)}
        onCheckout={() => console.log('Checkout')}
      />
    </div>
  );
}
