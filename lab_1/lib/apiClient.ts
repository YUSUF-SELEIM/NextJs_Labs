import { Product, initialProducts } from './mockData';

const getStoredProducts = (): Product[] => {
  if (typeof window === 'undefined') return initialProducts;
  const stored = localStorage.getItem('products');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return initialProducts;
    }
  }
  return initialProducts;
};

const saveProducts = (products: Product[]) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('products', JSON.stringify(products));
  }
};

export const apiClient = {
  getProducts: async (): Promise<Product[]> => getStoredProducts(),

  getProduct: async (id: string): Promise<Product> => {
    const products = getStoredProducts();
    const product = products.find(p => p.id === id);
    if (!product) throw new Error('Product not found');
    return product;
  },

  createProduct: async (data: Omit<Product, 'id' | 'rate' | 'createdAt'>): Promise<Product> => {
    const products = getStoredProducts();
    const newProduct: Product = {
      ...data,
      id: Date.now().toString(36) + Math.random().toString(36).substring(2, 6),
      rate: 0,
      createdAt: new Date().toISOString(),
    };
    const updated = [newProduct, ...products];
    saveProducts(updated);
    return newProduct;
  },

  updateProduct: async (id: string, data: Partial<Product>): Promise<Product> => {
    const products = getStoredProducts();
    const index = products.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Product not found');
    const updatedProduct = { ...products[index], ...data };
    products[index] = updatedProduct;
    saveProducts(products);
    return updatedProduct;
  },

  deleteProduct: async (id: string): Promise<void> => {
    const products = getStoredProducts();
    const filtered = products.filter(p => p.id !== id);
    if (filtered.length === products.length) throw new Error('Product not found');
    saveProducts(filtered);
  },
};