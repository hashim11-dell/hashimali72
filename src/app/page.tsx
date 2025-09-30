import Link from "next/link";

export default function HomePage() {
  return (
    <div className="text-center space-y-6">
      <h2 className="text-4xl font-bold">Welcome to ProStore</h2>
      <p className="text-lg">Your one-stop online shop for quality products.</p>
      <Link href="/products" className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition">
        Browse Products
      </Link>
    </div>
  );
}
