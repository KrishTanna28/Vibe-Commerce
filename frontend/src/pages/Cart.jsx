import React, { useEffect, useState } from "react";
import { getCart, removeFromCart } from "../api/api";
import CartItem from "../components/CartItem";
import { Link } from "react-router-dom";

export default function Cart() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadCart = () => 
    getCart()
      .then((res) => setCart(res.data))
      .finally(() => setLoading(false));

  const handleRemove = async (id) => {
    await removeFromCart(id);
    loadCart();
  };

  useEffect(() => {
    loadCart();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="header-uber">
        <div className="container-uber py-4">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-2xl hover:opacity-70 transition-opacity">
              ←
            </Link>
            <h1 className="text-2xl font-bold tracking-tight">Your Cart</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container-uber py-8">
        {cart.items.length === 0 ? (
          <div className="text-center py-20">
            <div className="mb-6">
              <svg className="w-24 h-24 mx-auto text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Add some products to get started</p>
            <Link to="/" className="btn-primary inline-block">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-200 mb-6">
              {cart.items.map((i) => (
                <CartItem key={i._id} item={i} onRemove={handleRemove} />
              ))}
            </div>

            {/* Summary */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex justify-between items-center mb-6">
                <span className="text-lg font-semibold">Total</span>
                <span className="text-3xl font-bold">₹{cart.total.toLocaleString()}</span>
              </div>
              <Link to="/checkout" className="btn-primary w-full block text-center">
                Proceed to Checkout
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
