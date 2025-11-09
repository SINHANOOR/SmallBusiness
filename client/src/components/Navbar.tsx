import { Link, useLocation } from "wouter";
import { ShoppingCart, User, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

interface NavbarProps {
  cartItemCount?: number;
  userRole?: "admin" | "editor" | null;
  onCartClick?: () => void;
}

export default function Navbar({ cartItemCount = 0, userRole = null, onCartClick }: NavbarProps) {
  const [location] = useLocation();

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/product", label: "Product" },
    { path: "/reviews", label: "Reviews" },
    ...(userRole ? [{ path: "/admin", label: "Admin" }] : []),
    { path: "/contact", label: "Contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/">
            <a className="text-xl font-bold tracking-tight hover-elevate active-elevate-2 rounded-md px-3 py-2" data-testid="link-home-logo">
              BeltCraft
            </a>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.path} href={link.path}>
                <a>
                  <Button
                    variant={location === link.path ? "secondary" : "ghost"}
                    data-testid={`link-nav-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </Button>
                </a>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {userRole && (
              <Badge variant="secondary" className="hidden sm:inline-flex" data-testid={`badge-role-${userRole}`}>
                {userRole}
              </Badge>
            )}
            
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={onCartClick}
              data-testid="button-cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartItemCount > 0 && (
                <Badge
                  className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                  data-testid="badge-cart-count"
                >
                  {cartItemCount}
                </Badge>
              )}
            </Button>

            <Button variant="ghost" size="icon" data-testid="button-user-menu">
              <User className="h-5 w-5" />
            </Button>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden" data-testid="button-mobile-menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="flex flex-col gap-4 mt-8">
                  {navLinks.map((link) => (
                    <Link key={link.path} href={link.path}>
                      <a>
                        <Button
                          variant={location === link.path ? "secondary" : "ghost"}
                          className="w-full justify-start"
                          data-testid={`link-mobile-${link.label.toLowerCase()}`}
                        >
                          {link.label}
                        </Button>
                      </a>
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
