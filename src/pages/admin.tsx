import React from 'react';
import Link from 'next/link';
import { AdminLayout } from '../components/AdminLayout';

const AdminPage = () => {
  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <nav>
        <ul className="list-none">
          <li><Link href="/admin/users">User Management</Link></li>
          <li><Link href="/admin/products">Product Management</Link></li>
          <li><Link href="/admin/orders">Order Management</Link></li>
          <li><Link href="/admin/analytics">Analytics</Link></li>
        </ul>
      </nav>
    </AdminLayout>
  );
};

export default AdminPage;