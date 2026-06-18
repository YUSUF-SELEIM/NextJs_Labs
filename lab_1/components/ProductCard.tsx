import Link from 'next/link';
import { Product } from '@/lib/mockData';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
      <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded" />
      <h3 className="font-semibold mt-2">{product.name}</h3>
      <p className="text-gray-600">${product.price.toFixed(2)}</p>
      <div className="flex items-center justify-between mt-2">
        <span className="text-sm">⭐ {product.rate}</span>
        <Link href={`/product/${product.id}`} className="text-blue-500 hover:underline text-sm">
          Details →
        </Link>
      </div>
    </div>
  );
}