import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';

const Orders: NextPage = () => {
  return (
    <div className='min-h-screen bg-gray-100 p-4'>
      <Head>
        <title>Orders - Family App</title>
      </Head>
      <h1 className='text-3xl font-bold mb-4'>Orders</h1>
      <div className='bg-white p-6 shadow-md rounded-lg'>
        {/* Orders would be listed here */}
        <p>No orders available.</p>
      </div>
    </div>
  );
};

export default Orders;
