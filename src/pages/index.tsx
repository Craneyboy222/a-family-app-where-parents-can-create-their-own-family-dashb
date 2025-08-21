import React from 'react';
import { NextPage } from 'next';
import Link from 'next/link';

const Home: NextPage = () => {
  return (
    <div className='min-h-screen bg-gray-100 flex flex-col items-center justify-center'>
      <h1 className='text-4xl font-bold'>Welcome to the Family App</h1>
      <p className='text-lg mt-4'>Manage your family activities efficiently.</p>
      <div className='mt-6'>
        <Link href='/login'>
          <a className='text-blue-500 underline'>Login</a>
        </Link>
        <span className='mx-2'>or</span>
        <Link href='/register'>
          <a className='text-blue-500 underline'>Register</a>
        </Link>
      </div>
    </div>
  );
};

export default Home;
