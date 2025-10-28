import React, { useEffect, useState } from "react";
import { getProducts, addToCart, getCart, updateCartQuantity } from "../api/api";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadCart = () => {
    getCart().then((res) => setCart(res.data));
  };

  useEffect(() => {
    Promise.all([
      getProducts().then((res) => setProducts(res.data)),
      getCart().then((res) => setCart(res.data))
    ]).finally(() => setLoading(false));
  }, []);

  const handleAddToCart = async (productId) => {
    await addToCart({ productId, quantity: 1 });
    loadCart();
  };

  const handleUpdateQuantity = async (productId, quantity) => {
    await updateCartQuantity({ productId, quantity });
    loadCart();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="header-uber">
        <div className="container-uber py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold tracking-tight">Store</h1>
            <Link to="/cart" className="btn-primary relative">
              View Cart
              {cart?.items?.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-white text-black text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center border-2 border-black">
                  {cart.items.length}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container-uber py-8">
        <div className="mb-8">
          <h2 className="text-4xl font-bold mb-2">Shop Products</h2>
          <p className="text-gray-600">Discover our curated collection</p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
          </div>
        ) : (
          <div className="product-grid">
            {products.map((product) => {
              const cartItem = cart?.items?.find(item => item.product?._id === product._id);
              return (
                <ProductCard
                  key={product._id}
                  product={product}
                  cartQuantity={cartItem?.quantity || 0}
                  onAdd={handleAddToCart}
                  onUpdateQuantity={handleUpdateQuantity}
                />
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
