import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { UserList } from '../components/UserList';
import { Spinner } from '../components/Spinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { AdminLayout } from '../components/AdminLayout';

const AdminUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/users')
      .then(response => {
        setUsers(response.data);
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
      <h1 className="text-2xl font-bold mb-4">User Management</h1>
      <UserList users={users} />
    </AdminLayout>
  );
};

export default AdminUsersPage;