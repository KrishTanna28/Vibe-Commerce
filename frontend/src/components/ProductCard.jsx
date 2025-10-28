import React from "react";

export default function ProductCard({ product, cartQuantity, onAdd, onUpdateQuantity }) {
  const handleIncrement = () => {
    onUpdateQuantity(product._id, cartQuantity + 1);
  };

  const handleDecrement = () => {
    if (cartQuantity > 0) {
      onUpdateQuantity(product._id, cartQuantity - 1);
    }
  };

  return (
    <div className="card p-0 overflow-hidden group cursor-pointer">
      <div className="aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.image || "https://via.placeholder.com/400"}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-lg mb-1 truncate">{product.name}</h3>
        {product.description && (
          <p className="text-gray-500 text-sm mb-3 line-clamp-2">{product.description}</p>
        )}
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold">₹{product.price.toLocaleString()}</span>
          
          {cartQuantity > 0 ? (
            <div className="flex items-center gap-2 bg-black text-white rounded-lg overflow-hidden">
              <button
                onClick={handleDecrement}
                className="px-3 py-2 hover:bg-gray-800 transition-colors active:scale-95"
              >
                −
              </button>
              <span className="px-2 font-medium min-w-[2rem] text-center">{cartQuantity}</span>
              <button
                onClick={handleIncrement}
                className="px-3 py-2 hover:bg-gray-800 transition-colors active:scale-95"
              >
                +
              </button>
            </div>
          ) : (
            <button
              onClick={() => onAdd(product._id)}
              className="bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 active:scale-95 transition-all duration-200"
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
