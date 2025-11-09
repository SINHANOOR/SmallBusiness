import { useState } from "react";
import Navbar from "@/components/Navbar";
import ReviewCard from "@/components/ReviewCard";
import ReviewForm from "@/components/ReviewForm";
import Footer from "@/components/Footer";
import CartSidebar from "@/components/CartSidebar";

export default function Reviews() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const mockReviews = [
    {
      userName: "Sarah Johnson",
      rating: 5,
      comment: "Absolutely love this leather belt! The quality is outstanding and it fits my watch perfectly. The craftsmanship is evident in every detail. Highly recommend to anyone looking for a premium watch strap.",
      createdAt: "2024-12-28"
    },
    {
      userName: "Michael Chen",
      rating: 4,
      comment: "Great product overall. The leather feels premium and the stitching is very well done. Shipping was fast too. Only minor issue was the color was slightly darker than expected, but still beautiful.",
      createdAt: "2024-12-25"
    },
    {
      userName: "Emma Davis",
      rating: 5,
      comment: "Best watch strap I've ever purchased! The customization options were perfect and the final product exceeded my expectations. Worth every penny.",
      createdAt: "2024-12-20"
    },
    {
      userName: "James Wilson",
      rating: 5,
      comment: "Exceptional quality and beautiful design. The leather is soft yet durable. Customer service was also very helpful with sizing questions.",
      createdAt: "2024-12-18"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar 
        cartItemCount={0}
        userRole={null}
        onCartClick={() => setIsCartOpen(true)}
      />

      <main className="flex-1 container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8" data-testid="text-reviews-title">Customer Reviews</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-2">
                <div className="text-5xl font-bold">4.8</div>
                <div>
                  <div className="text-sm text-muted-foreground">out of 5</div>
                  <div className="text-sm text-muted-foreground">{mockReviews.length} reviews</div>
                </div>
              </div>
            </div>

            {mockReviews.map((review, index) => (
              <ReviewCard key={index} {...review} />
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <ReviewForm onSubmit={(data) => console.log('Review submitted:', data)} />
            </div>
          </div>
        </div>
      </main>

      <Footer />

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={[]}
        onCheckout={() => console.log('Checkout')}
      />
    </div>
  );
}
