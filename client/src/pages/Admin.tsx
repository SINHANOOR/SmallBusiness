import Navbar from "@/components/Navbar";
import AdminSidebar from "@/components/AdminSidebar";
import OrdersTable from "@/components/OrdersTable";
import EventManagement from "@/components/EventManagement";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, ShoppingBag, MessageSquare, TrendingUp } from "lucide-react";

export default function Admin() {
  const mockOrders = [
    {
      id: "ORD-001",
      customerName: "Emily Watson",
      productName: "Custom Watch Leather Belt",
      amount: 89.99,
      paymentStatus: "completed" as const,
      createdAt: "2024-12-28"
    },
    {
      id: "ORD-002",
      customerName: "David Kim",
      productName: "Custom Watch Leather Belt",
      amount: 89.99,
      paymentStatus: "pending" as const,
      createdAt: "2024-12-27"
    }
  ];

  const mockEvents = [
    { id: 1, title: "New Arrival", content: "Premium black leather collection now available", date: "2025-01-10" },
    { id: 2, title: "Sale", content: "15% off on all orders over $100", date: "2025-01-15" }
  ];

  const stats = [
    { title: "Total Orders", value: "156", icon: ShoppingBag, change: "+12% from last month" },
    { title: "Products", value: "1", icon: Package, change: "Active" },
    { title: "Reviews", value: "127", icon: MessageSquare, change: "+8 this week" },
    { title: "Revenue", value: "$14,034", icon: TrendingUp, change: "+23% from last month" }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar cartItemCount={0} userRole="admin" />
      
      <div className="flex flex-1">
        <AdminSidebar userRole="admin" />
        
        <main className="flex-1 p-8 overflow-auto">
          <div className="max-w-7xl mx-auto space-y-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
              <p className="text-muted-foreground">Overview of your store performance</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <Card key={index}>
                  <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                    <stat.icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <OrdersTable orders={mockOrders} />
            
            <EventManagement 
              events={mockEvents}
              onAddEvent={(event) => console.log('Add event:', event)}
              onDeleteEvent={(id) => console.log('Delete event:', id)}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
