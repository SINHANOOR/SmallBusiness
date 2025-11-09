import Navbar from '../Navbar';

export default function NavbarExample() {
  return (
    <Navbar 
      cartItemCount={3} 
      userRole="admin"
      onCartClick={() => console.log('Cart clicked')}
    />
  );
}
