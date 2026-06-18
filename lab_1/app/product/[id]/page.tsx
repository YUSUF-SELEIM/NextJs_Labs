import { initialProducts } from '@/lib/mockData';

export async function generateStaticParams() {
  return initialProducts.map(p => ({ id: p.id }));
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  console.log(params.id); 
  const product = initialProducts.find(async p => p.id === params.id);
  if (!product) return <p className="text-red-500">Product not found</p>;

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold">{product.name}</h1>
      <img src={product.image} alt={product.name} className="w-full h-64 object-cover rounded my-4" />
      <p className="text-lg">Price: ${product.price.toFixed(2)}</p>
      <p>Category: {product.category}</p>
      <p>Rating: ⭐ {product.rate}</p>
      <p className="text-sm text-gray-400">ID: {product.id}</p>
    </div>
  );
}