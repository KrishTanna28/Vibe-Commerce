import React from "react";
import { useNavigate } from "react-router-dom";

export default function ReceiptModal({ show, receipt, onClose }) {
  const navigate = useNavigate();

  if (!show) return null;

  const handleClose = () => {
    onClose();
    navigate("/");
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="p-8">
          {/* Success Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-center mb-2">Order Confirmed!</h2>
          <p className="text-gray-600 text-center mb-8">Thank you for your purchase</p>

          {/* Order Details */}
          <div className="bg-gray-50 rounded-lg p-6 mb-6 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Order Total</span>
              <span className="text-2xl font-bold">₹{receipt.total.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-gray-200">
              <span className="text-gray-600">Order Date</span>
              <span className="font-medium">{new Date(receipt.timestamp).toLocaleDateString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Order Time</span>
              <span className="font-medium">{new Date(receipt.timestamp).toLocaleTimeString()}</span>
            </div>
            {receipt.user && (
              <>
                <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                  <span className="text-gray-600">Name</span>
                  <span className="font-medium">{receipt.user.name}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Email</span>
                  <span className="font-medium">{receipt.user.email}</span>
                </div>
              </>
            )}
          </div>

          <button
            onClick={handleClose}
            className="btn-primary w-full"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
