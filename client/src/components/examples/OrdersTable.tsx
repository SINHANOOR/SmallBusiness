import OrdersTable from '../OrdersTable';

export default function OrdersTableExample() {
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
    },
    {
      id: "ORD-003",
      customerName: "Lisa Brown",
      productName: "Custom Watch Leather Belt",
      amount: 89.99,
      paymentStatus: "completed" as const,
      createdAt: "2024-12-26"
    }
  ];

  return <OrdersTable orders={mockOrders} />;
}
