import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Package, MessageSquare, Calendar, ShoppingBag, Users, BarChart3 } from "lucide-react";
import { Separator } from "@/components/ui/separator";

interface AdminSidebarProps {
  userRole: "admin" | "editor";
}

export default function AdminSidebar({ userRole }: AdminSidebarProps) {
  const [location] = useLocation();

  const adminLinks = [
    { path: "/admin", label: "Dashboard", icon: BarChart3, roles: ["admin", "editor"] },
    { path: "/admin/events", label: "Events", icon: Calendar, roles: ["admin", "editor"] },
    { path: "/admin/product", label: "Product", icon: Package, roles: ["admin"] },
    { path: "/admin/reviews", label: "Reviews", icon: MessageSquare, roles: ["admin"] },
    { path: "/admin/orders", label: "Orders", icon: ShoppingBag, roles: ["admin"] },
    { path: "/admin/users", label: "Users", icon: Users, roles: ["admin"] },
  ];

  const filteredLinks = adminLinks.filter(link => link.roles.includes(userRole));

  return (
    <div className="w-64 border-r bg-card h-screen sticky top-0 p-6 space-y-4">
      <div>
        <h2 className="text-lg font-bold mb-1">Admin Panel</h2>
        <p className="text-sm text-muted-foreground capitalize">{userRole} Access</p>
      </div>

      <Separator />

      <nav className="space-y-2">
        {filteredLinks.map((link) => {
          const Icon = link.icon;
          const isActive = location === link.path;
          
          return (
            <Link key={link.path} href={link.path}>
              <a>
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className="w-full justify-start gap-3"
                  data-testid={`link-admin-${link.label.toLowerCase()}`}
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </Button>
              </a>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
