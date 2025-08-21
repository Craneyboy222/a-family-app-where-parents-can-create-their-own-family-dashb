import Link from 'next/link';

export default function Custom500() {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="text-center">
        <h1 className="text-6xl font-bold">500</h1>
        <p className="mt-4">Internal Server Error</p>
        <Link href="/">
          <a className="mt-6 inline-block text-blue-500 hover:underline">Try again</a>
        </Link>
      </div>
    </div>
  );
}