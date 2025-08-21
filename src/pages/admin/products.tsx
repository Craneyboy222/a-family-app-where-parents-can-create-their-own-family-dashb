import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ProductList } from '../components/ProductList';
import { Spinner } from '../components/Spinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { AdminLayout } from '../components/AdminLayout';

const AdminProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/products')
      .then(response => {
        setProducts(response.data);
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
      <h1 className="text-2xl font-bold mb-4">Product Management</h1>
      <ProductList products={products} />
    </AdminLayout>
  );
};

export default AdminProductsPage;