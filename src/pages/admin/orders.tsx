import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { OrderList } from '../components/OrderList';
import { Spinner } from '../components/Spinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { AdminLayout } from '../components/AdminLayout';

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/orders')
      .then(response => {
        setOrders(response.data);
        setLoading(false);
      })
      .catch(error => {
        setError(error);
        setLoading(false);
      });
  }, []);

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold mb-4">Order Management</h1>
      <OrderList orders={orders} />
    </AdminLayout>
  );
};

export default AdminOrdersPage;