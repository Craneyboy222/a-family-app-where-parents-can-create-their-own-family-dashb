import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';

const Products: NextPage = () => {
  return (
    <div className='min-h-screen bg-gray-100 p-4'>
      <Head>
        <title>Products - Family App</title>
      </Head>
      <h1 className='text-3xl font-bold mb-4'>Products</h1>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
        {/* Product items would be dynamically generated here */}
        <Link href='/products/1'>
          <a className='bg-white p-4 rounded-lg shadow hover:shadow-md transition'>
            <h2 className='text-xl font-semibold'>Product 1</h2>
            <p>Description of Product 1</p>
          </a>
        </Link>
        <Link href='/products/2'>
          <a className='bg-white p-4 rounded-lg shadow hover:shadow-md transition'>
            <h2 className='text-xl font-semibold'>Product 2</h2>
            <p>Description of Product 2</p>
          </a>
        </Link>
      </div>
    </div>
  );
};

export default Products;
