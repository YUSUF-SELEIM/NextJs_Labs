'use client';

import { useState, useEffect } from 'react';
import { mockQuotes } from '@/lib/mockData';
import toast from 'react-hot-toast';

export default function QuotesPage() {
  const [quotes] = useState(mockQuotes);

  useEffect(() => {
    const interval = setInterval(() => {
      const random = mockQuotes[Math.floor(Math.random() * mockQuotes.length)];
      toast(`📖 "${random.text}" — ${random.author}`, { duration: 5000 });
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold flex items-center gap-2">
        Daily Quotes
        <span className="text-sm font-normal text-gray-400">(SSR simulated · toasts every 15s)</span>
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        {quotes.map((q, i) => (
          <div key={i} className="border p-4 rounded shadow bg-white">
            <p className="italic">“{q.text}”</p>
            <p className="text-sm text-gray-500 mt-2">— {q.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
}