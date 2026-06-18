'use client';

import { useState, useEffect, useTransition } from 'react';
import { Product } from '@/lib/mockData';
import { apiClient } from '@/lib/apiClient';
import ProductForm from '@/components/ProductForm';
import toast from 'react-hot-toast';

interface Session {
  user: { name: string; email: string };
}

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [session, setSession] = useState<Session | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const storedSession = localStorage.getItem('session');
    if (storedSession) {
      try {
        setSession(JSON.parse(storedSession));
      } catch {}
    }
    apiClient.getProducts().then(setProducts);
  }, []);

  const isAuth = !!session;

  const signIn = () => {
    const newSession = { user: { name: 'Demo User', email: 'demo@lab.com' } };
    setSession(newSession);
    localStorage.setItem('session', JSON.stringify(newSession));
    toast.success('Signed in');
  };

  const signOut = () => {
    setSession(null);
    localStorage.removeItem('session');
    toast.success('Signed out');
  };

  const handleAdd = (data: Omit<Product, 'id' | 'rate' | 'createdAt'>) => {
    startTransition(async () => {
      try {
        const newProduct = await apiClient.createProduct(data);
        setProducts(prev => [newProduct, ...prev]);
        toast.success('Product added');
      } catch (err) {
        toast.error('Failed to add product');
      }
    });
  };

  const handleUpdate = (data: Omit<Product, 'id' | 'rate' | 'createdAt'>) => {
    if (!editingProduct) return;
    startTransition(async () => {
      try {
        const updated = await apiClient.updateProduct(editingProduct.id, data);
        setProducts(prev => prev.map(p => p.id === updated.id ? updated : p));
        setEditingProduct(null);
        toast.success('Product updated');
      } catch (err) {
        toast.error('Failed to update product');
      }
    });
  };

  const handleDelete = (id: string) => {
    if (!confirm('Delete this product?')) return;
    startTransition(async () => {
      try {
        await apiClient.deleteProduct(id);
        setProducts(prev => prev.filter(p => p.id !== id));
        toast.success('Product deleted');
      } catch (err) {
        toast.error('Failed to delete product');
      }
    });
  };

  const displayedProducts = isAuth ? products : products.slice(0, 3);

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Admin Panel</h1>
        <div>
          {isAuth ? (
            <button onClick={signOut} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
              Sign Out
            </button>
          ) : (
            <button onClick={signIn} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Sign In
            </button>
          )}
        </div>
      </div>
      <p className="mb-4 text-gray-600">
        {isAuth ? `Logged in as ${session.user.name}` : 'Not logged in – read‑only (first 3 products)'}
      </p>

      {isAuth && (
        <div className="mb-6">
          <h2 className="font-semibold mb-2">{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
          <ProductForm
            initialData={editingProduct}
            onSubmit={editingProduct ? handleUpdate : handleAdd}
            onCancel={() => setEditingProduct(null)}
            isPending={isPending}
          />
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {displayedProducts.map(p => (
          <div key={p.id} className="border p-4 rounded shadow">
            <h3 className="font-semibold">{p.name}</h3>
            <p>${p.price.toFixed(2)}</p>
            <p className="text-sm text-gray-500">{p.category}</p>
            {isAuth && (
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => setEditingProduct(p)}
                  className="text-blue-500 hover:underline text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(p.id)}
                  className="text-red-500 hover:underline text-sm"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}