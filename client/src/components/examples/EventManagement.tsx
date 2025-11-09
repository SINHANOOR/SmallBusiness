import EventManagement from '../EventManagement';

export default function EventManagementExample() {
  const mockEvents = [
    { id: 1, title: "New Arrival", content: "Premium black leather collection now available", date: "2025-01-10" },
    { id: 2, title: "Sale", content: "15% off on all orders over $100", date: "2025-01-15" }
  ];

  return (
    <EventManagement
      events={mockEvents}
      onAddEvent={(event) => console.log('Add event:', event)}
      onDeleteEvent={(id) => console.log('Delete event:', id)}
    />
  );
}
