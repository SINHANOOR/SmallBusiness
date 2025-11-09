import AdminSidebar from '../AdminSidebar';

export default function AdminSidebarExample() {
  return (
    <div className="flex h-screen">
      <AdminSidebar userRole="admin" />
      <div className="flex-1 p-8">
        <h1 className="text-2xl font-bold">Admin Content Area</h1>
      </div>
    </div>
  );
}
