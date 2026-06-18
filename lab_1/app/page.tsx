'use client';

import { useState, useEffect, useDeferredValue, useTransition } from 'react';
import { Product } from '@/lib/mockData';
import { apiClient } from '@/lib/apiClient';
import { initialProducts } from '@/lib/mockData';
import ProductCard from '@/components/ProductCard';

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [isPending, startTransition] = useTransition();
  const deferredSearch = useDeferredValue(searchTerm);

  // Simulate ISR: re-fetch from localStorage every 10s
  useEffect(() => {
    const interval = setInterval(() => {
      apiClient.getProducts().then(data => setProducts(data));
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  // also load initial data on mount
  useEffect(() => {
    apiClient.getProducts().then(data => setProducts(data));
  }, []);

  const filteredProducts = products
    .filter(p => {
      const matchName = p.name.toLowerCase().includes(deferredSearch.toLowerCase());
      const matchCategory = category === 'all' || p.category === category;
      return matchName && matchCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rate-asc') return (a.rate || 0) - (b.rate || 0);
      if (sortBy === 'rate-desc') return (b.rate || 0) - (a.rate || 0);
      return 0;
    });

  return (
    <div>
      <h1 className="text-2xl font-bold flex items-center gap-2">
        Products
        <span className="text-sm font-normal text-gray-400">(ISR simulated – revalidate 10s)</span>
      </h1>

      <div className="flex flex-wrap gap-3 my-4">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border p-2 rounded flex-1 min-w-[150px]"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="all">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="clothing">Clothing</option>
          <option value="books">Books</option>
          <option value="home">Home</option>
        </select>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="default">Sort by</option>
          <option value="price-asc">Price ↑</option>
          <option value="price-desc">Price ↓</option>
          <option value="rate-asc">Rating ↑</option>
          <option value="rate-desc">Rating ↓</option>
        </select>
        <button
          onClick={() => {
            apiClient.getProducts().then(data => setProducts(data));
          }}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Refresh (ISR)
        </button>
      </div>

      {isPending && <p className="text-gray-500">Updating…</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredProducts.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}