interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
}

const products: Product[] = [
  { id: 1, name: "Headphones", price: "$80", image: "/way/head.jpeg" },
  { id: 2, name: "Smart Watch", price: "$120", image: "/way/watch.jpeg" },
  { id: 3, name: "Sneakers", price: "$90", image: "/way/sneakr.jpeg" },
];

export default function ProductsPage() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {products.map((product) => (
        <div key={product.id} className="bg-white shadow p-4 rounded hover:shadow-lg transition">
          <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded" />
          <h3 className="text-xl font-semibold mt-2">{product.name}</h3>
          <p className="text-blue-600 font-bold">{product.price}</p>
          <button className="mt-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}
