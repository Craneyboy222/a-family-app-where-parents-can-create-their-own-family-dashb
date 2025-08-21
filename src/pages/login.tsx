import React from 'react';
import { NextPage } from 'next';
import { useForm } from 'react-hook-form';
import Head from 'next/head';

const Login: NextPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data: any) => {
    // Handle login
  };

  return (
    <div className='min-h-screen flex flex-col items-center justify-center bg-gray-100'>
      <Head>
        <title>Login - Family App</title>
      </Head>
      <h1 className='text-2xl font-bold mb-4'>Login</h1>
      <form onSubmit={handleSubmit(onSubmit)} className='bg-white p-8 shadow-md rounded-lg w-full max-w-md'>
        <div className='mb-4'>
          <label htmlFor='email' className='block text-sm font-medium text-gray-700'>Email</label>
          <input {...register('email', { required: 'Email is required' })} type='email' id='email' className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50' />
          {errors.email && <span className='text-red-600 text-sm'>{errors.email.message}</span>}
        </div>
        <div className='mb-4'>
          <label htmlFor='password' className='block text-sm font-medium text-gray-700'>Password</label>
          <input {...register('password', { required: 'Password is required' })} type='password' id='password' className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50' />
          {errors.password && <span className='text-red-600 text-sm'>{errors.password.message}</span>}
        </div>
        <button type='submit' className='w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600'>Login</button>
      </form>
    </div>
  );
};

export default Login;
