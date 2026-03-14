import Link from "next/link";

export default function Home() {
  return (
    <div className="text-center p-10">
      <h1 className="text-4xl font-bold">Shoe Store</h1>

      <p className="mt-4">Welcome to the best shoe collection.</p>

      <div className="mt-6 space-x-4">
        <Link href="/products" className="bg-blue-500 text-white px-4 py-2 rounded">
          View Products
        </Link>

        <Link href="/about" className="bg-black text-white px-4 py-2 rounded">
          About Us
        </Link>
      </div>
    </div>
  );
}