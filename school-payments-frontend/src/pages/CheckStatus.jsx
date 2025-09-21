export default function CheckStatus() {
  return (
    <div className="max-w-lg mx-auto mt-12 p-6 bg-gray-800 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4">Check Payment Status</h2>
      <form className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Order ID"
          className="p-3 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button className="py-3 bg-blue-500 rounded-lg hover:bg-blue-600 font-semibold transition-colors">
          Check Status
        </button>
      </form>
    </div>
  );
}
