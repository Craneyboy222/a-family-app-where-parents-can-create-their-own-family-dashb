import React from 'react';
import { NextPage } from 'next';
import { useRouter } from 'next/router';
import Head from 'next/head';

const ProductDetail: NextPage = () => {
  const router = useRouter();
  const { id } = router.query;

  return (
    <div className='min-h-screen bg-gray-100 p-4'>
      <Head>
        <title>Product Detail - Family App</title>
      </Head>
      <h1 className='text-3xl font-bold mb-4'>Product Detail</h1>
      <div className='bg-white p-6 shadow-md rounded-lg'>
        <h2 className='text-2xl font-semibold'>Product {id}</h2>
        <p>Details about product {id} will be displayed here.</p>
      </div>
    </div>
  );
};

export default ProductDetail;
