import { Separator } from "@/components/ui/separator";
import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="border-t bg-card mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">BeltCraft</h3>
            <p className="text-sm text-muted-foreground">
              Premium handcrafted watch leather belts for the discerning enthusiast.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/product"><a className="text-muted-foreground hover:text-foreground">Product</a></Link>
              </li>
              <li>
                <Link href="/reviews"><a className="text-muted-foreground hover:text-foreground">Reviews</a></Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about"><a className="text-muted-foreground hover:text-foreground">About Us</a></Link>
              </li>
              <li>
                <Link href="/contact"><a className="text-muted-foreground hover:text-foreground">Contact</a></Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-foreground">Shipping Info</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground">Returns</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground">Care Guide</a></li>
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="text-center text-sm text-muted-foreground">
          <p>&copy; 2025 BeltCraft. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
