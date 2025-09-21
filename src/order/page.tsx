export default function Order() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold">Place an Order</h1>
      <form className="mt-6 space-y-4">
        <input
          placeholder="Full Name"
          className="w-full border rounded p-2"
        />
        <input
          placeholder="Email or Phone"
          className="w-full border rounded p-2"
        />
        <select className="w-full border rounded p-2">
          <option>Quinoa Bowl</option>
          <option>Grilled Salmon</option>
          <option>Green Salad</option>
        </select>
        <textarea
          placeholder="Delivery Address"
          className="w-full border rounded p-2"
        />
        <button
          type="button"
          className="bg-emerald-500 text-white px-4 py-2 rounded"
        >
          Submit Order
        </button>
      </form>
    </div>
  );
}
