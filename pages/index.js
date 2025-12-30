import { useState } from 'react';
import SearchFilter from '../components/SearchFilter';
import Link from 'next/link';

const MOCK_PRODUCTS = [
  { id: '1', jina: 'iPhone 13 Pro', bei: 1500000, category: 'Simu', maelezo: 'Simu mpya kabisa', picha: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80' },
  { id: '2', jina: 'Viatu vya Nike', bei: 80000, category: 'Mavazi', maelezo: 'Size 42, rangi nyeusi', picha: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80' },
  { id: '3', jina: 'Sofa la Kisasa', bei: 450000, category: 'Nyumbani', maelezo: 'Sofa la watu watatu', picha: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=80' },
];

export default function Home() {
  const [products, setProducts] = useState(MOCK_PRODUCTS);

  const handleBuy = async (p) => {
    const simu = prompt("Weka namba ya simu ya M-Pesa (07...)");
    if(!simu) return;
    alert(`Inatuma ombi la TZS ${p.bei} kwenda ${simu}...`);
    setTimeout(() => alert("Angalia simu yako kuweka PIN!"), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-green-700 text-white p-4 shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-tight">SokoLetu 🇹🇿</h1>
          <div className="space-x-6 text-sm font-medium">
            <Link href="/auth" className="hover:text-green-200">Ingia</Link>
            <Link href="/dashboard" className="hover:text-green-200">Uza Bidhaa</Link>
          </div>
        </div>
      </nav>
      <main className="max-w-6xl mx-auto p-6">
        <div className="text-center py-10">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-2">Karibu Sokoni</h2>
          <p className="text-gray-500">Nunua na uze bidhaa kwa usalama na M-Pesa</p>
        </div>
        <SearchFilter products={MOCK_PRODUCTS} setFilteredProducts={setProducts} />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {products.map((p) => (
            <div key={p.id} className="bg-white rounded-xl shadow-sm hover:shadow-xl transition duration-300 overflow-hidden border border-gray-100">
              <div className="h-48 w-full bg-gray-200 relative">
                <img src={p.picha} alt={p.jina} className="w-full h-full object-cover" />
                <span className="absolute top-2 right-2 bg-white px-2 py-1 text-xs font-bold rounded-full uppercase tracking-wide">
                  {p.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg text-gray-900">{p.jina}</h3>
                <p className="text-gray-500 text-sm mt-1">{p.maelezo}</p>
                <div className="flex justify-between items-center mt-6">
                  <span className="text-green-700 font-extrabold text-xl">
                    {new Intl.NumberFormat('sw-TZ', { style: 'currency', currency: 'TZS', maximumSignificantDigits: 3 }).format(p.bei)}
                  </span>
                  <button 
                    onClick={() => handleBuy(p)}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition"
                  >
                    Nunua
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}