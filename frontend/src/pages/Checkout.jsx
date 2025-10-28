import React, { useState } from "react";
import { checkout } from "../api/api";
import ReceiptModal from "../components/ReceiptModal";
import { Link } from "react-router-dom";

export default function Checkout() {
  const [form, setForm] = useState({ name: "", email: "" });
  const [receipt, setReceipt] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await checkout({ ...form });
      setReceipt(res.data);
    } catch (error) {
      alert("Checkout failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="header-uber">
        <div className="container-uber py-4">
          <div className="flex items-center gap-4">
            <Link to="/cart" className="text-2xl hover:opacity-70 transition-opacity">
              ←
            </Link>
            <h1 className="text-2xl font-bold tracking-tight">Checkout</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container-uber py-8">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-xl border border-gray-200 p-8">
            <h2 className="text-2xl font-bold mb-6">Complete your order</h2>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-2">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="input-field"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="input-field"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Processing..." : "Place Order"}
              </button>
            </form>
          </div>
        </div>
      </main>

      <ReceiptModal show={!!receipt} receipt={receipt} onClose={() => setReceipt(null)} />
    </div>
  );
}
