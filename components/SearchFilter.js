import { useState } from 'react';

export default function SearchFilter({ products, setFilteredProducts }) {
  const [activeCat, setActiveCat] = useState("Zote");
  const categories = ["Zote", "Vifaa", "Mavazi", "Nyumbani", "Simu"];

  const handleSearch = (text) => {
    const filtered = products.filter(p => 
      p.jina.toLowerCase().includes(text.toLowerCase())
    );
    setFilteredProducts(filtered);
  };

  return (
    <div className="mb-6 space-y-4">
      <input 
        type="text" 
        placeholder="Tafuta bidhaa..." 
        className="w-full p-3 border rounded shadow-sm focus:ring-2 focus:ring-green-500 outline-none"
        onChange={(e) => handleSearch(e.target.value)}
      />
      <div className="flex gap-2">
        {categories.map(c => (
          <button 
            key={c}
            onClick={() => setActiveCat(c)}
            className={`px-4 py-1 rounded-full text-sm ${activeCat === c ? 'bg-green-600 text-white' : 'bg-gray-200'}`}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}