export default function Contact() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold">Contact Us</h1>
      <form className="mt-6 space-y-4">
        <input placeholder="Name" className="w-full border rounded p-2" />
        <input placeholder="Email" className="w-full border rounded p-2" />
        <textarea placeholder="Message" className="w-full border rounded p-2" />
        <button
          type="button"
          className="bg-teal-600 text-white px-4 py-2 rounded"
        >
          Send Message
        </button>
      </form>
      <div className="mt-6 text-slate-600">
        <p>Phone: +92 300 0000000</p>
        <p>Email: info@healthylife.com</p>
      </div>
    </div>
  );
}
