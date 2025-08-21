import React from 'react';
import { NextPage } from 'next';
import { useForm } from 'react-hook-form';
import Head from 'next/head';

const Profile: NextPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data: any) => {
    // Handle profile update
  };

  return (
    <div className='min-h-screen bg-gray-100 p-4'>
      <Head>
        <title>Profile - Family App</title>
      </Head>
      <h1 className='text-3xl font-bold mb-4'>User Profile</h1>
      <form onSubmit={handleSubmit(onSubmit)} className='bg-white p-6 shadow-md rounded-lg max-w-md'>
        <div className='mb-4'>
          <label htmlFor='name' className='block text-sm font-medium text-gray-700'>Name</label>
          <input {...register('name', { required: 'Name is required' })} type='text' id='name' className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50' />
          {errors.name && <span className='text-red-600 text-sm'>{errors.name.message}</span>}
        </div>
        <div className='mb-4'>
          <label htmlFor='email' className='block text-sm font-medium text-gray-700'>Email</label>
          <input {...register('email', { required: 'Email is required' })} type='email' id='email' className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50' />
          {errors.email && <span className='text-red-600 text-sm'>{errors.email.message}</span>}
        </div>
        <button type='submit' className='w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600'>Update Profile</button>
      </form>
    </div>
  );
};

export default Profile;
