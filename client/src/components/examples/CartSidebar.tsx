import { useState } from 'react';
import CartSidebar from '../CartSidebar';
import { Button } from '@/components/ui/button';
import mainImage from '@assets/generated_images/Main_product_white_background_df4ffdb9.png';

export default function CartSidebarExample() {
  const [isOpen, setIsOpen] = useState(true);

  const mockItems = [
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
    <div className="p-8">
      <Button onClick={() => setIsOpen(true)}>Open Cart</Button>
      <CartSidebar
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        items={mockItems}
        onRemoveItem={(id) => console.log('Remove item:', id)}
        onCheckout={() => console.log('Checkout clicked')}
      />
    </div>
  );
}
