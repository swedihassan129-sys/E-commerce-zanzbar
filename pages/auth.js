import { useState } from 'react';
export default function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-green-700 mb-6">
          {isLogin ? 'Ingia SokoLetu' : 'Jisajili SokoLetu'}
        </h2>
        <form className="space-y-4">
          {!isLogin && (
            <input type="text" placeholder="Jina Kamili" className="w-full p-3 border rounded" />
          )}
          <input type="email" placeholder="Barua Pepe" className="w-full p-3 border rounded" />
          <input type="password" placeholder="Nenosiri" className="w-full p-3 border rounded" />
          <button className="w-full bg-green-600 text-white p-3 rounded font-bold hover:bg-green-700">
            {isLogin ? 'Ingia' : 'Jisajili'}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-blue-600 cursor-pointer" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? 'Huna akaunti? Jisajili' : 'Una akaunti? Ingia'}
        </p>
      </div>
    </div>
  );
}