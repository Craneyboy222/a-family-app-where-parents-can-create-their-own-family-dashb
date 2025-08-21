import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { AnalyticsDashboard } from '../components/AnalyticsDashboard';
import { Spinner } from '../components/Spinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { AdminLayout } from '../components/AdminLayout';

const AdminAnalyticsPage = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/analytics')
      .then(response => {
        setAnalytics(response.data);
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
      <h1 className="text-2xl font-bold mb-4">Analytics</h1>
      <AnalyticsDashboard data={analytics} />
    </AdminLayout>
  );
};

export default AdminAnalyticsPage;