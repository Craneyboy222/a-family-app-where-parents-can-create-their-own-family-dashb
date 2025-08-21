import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';

const Dashboard: NextPage = () => {
  return (
    <div className='min-h-screen bg-gray-100 p-4'>
      <Head>
        <title>Dashboard - Family App</title>
      </Head>
      <h1 className='text-3xl font-bold mb-4'>Family Dashboard</h1>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
        <Link href='/dinnerschedule'>
          <a className='bg-white p-4 rounded-lg shadow hover:shadow-md transition'>
            <h2 className='text-xl font-semibold'>Dinner Schedule</h2>
            <p>Manage your family dinner plans.</p>
          </a>
        </Link>
        <Link href='/chores'>
          <a className='bg-white p-4 rounded-lg shadow hover:shadow-md transition'>
            <h2 className='text-xl font-semibold'>Chore Management</h2>
            <p>Assign and track chores.</p>
          </a>
        </Link>
        <Link href='/pocketmoney'>
          <a className='bg-white p-4 rounded-lg shadow hover:shadow-md transition'>
            <h2 className='text-xl font-semibold'>Pocket Money</h2>
            <p>Track pocket money transactions.</p>
          </a>
        </Link>
        <Link href='/calendar'>
          <a className='bg-white p-4 rounded-lg shadow hover:shadow-md transition'>
            <h2 className='text-xl font-semibold'>Family Calendar</h2>
            <p>View family events and notifications.</p>
          </a>
        </Link>
        <Link href='/media'>
          <a className='bg-white p-4 rounded-lg shadow hover:shadow-md transition'>
            <h2 className='text-xl font-semibold'>Media Sharing</h2>
            <p>Share photos and videos.</p>
          </a>
        </Link>
        <Link href='/chat'>
          <a className='bg-white p-4 rounded-lg shadow hover:shadow-md transition'>
            <h2 className='text-xl font-semibold'>Family Chat</h2>
            <p>Stay connected with family messaging.</p>
          </a>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
