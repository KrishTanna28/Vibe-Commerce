import React from "react";

export default function CartItem({ item, onRemove }) {
  if (!item || !item.product) {
    return null;
  }

  return (
    <div className="flex items-center gap-4 p-6 hover:bg-gray-50 transition-colors">
      <div className="w-20 h-20 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
        <img
          src={item.product.image || "https://via.placeholder.com/80"}
          alt={item.product.name}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-lg truncate">{item.product.name}</h3>
        <p className="text-gray-600 text-sm">Quantity: {item.quantity}</p>
      </div>
      
      <div className="text-right">
        <p className="font-bold text-lg">₹{(item.product.price * item.quantity).toLocaleString()}</p>
        <p className="text-gray-500 text-sm">₹{item.product.price.toLocaleString()} each</p>
      </div>
      
      <button
        onClick={() => onRemove(item._id)}
        className="ml-4 p-2 hover:bg-gray-200 rounded-lg transition-colors group"
        aria-label="Remove item"
      >
        <svg className="w-5 h-5 text-gray-600 group-hover:text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
