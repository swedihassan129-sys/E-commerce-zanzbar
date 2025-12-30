export default function Dashboard() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Dashibodi Yangu</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 shadow rounded border-l-4 border-green-500">
          <h3 className="text-gray-500">Mapato Yako</h3>
          <p className="text-2xl font-bold">TZS 0.00</p>
        </div>
        <div className="bg-white p-6 shadow rounded border-l-4 border-blue-500">
          <h3 className="text-gray-500">Oda Mpya</h3>
          <p className="text-2xl font-bold">0</p>
        </div>
      </div>
    </div>
  );
}