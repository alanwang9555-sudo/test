'use client';

import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { removeFromCart, updateQuantity, clearCart } from '../../store/cartSlice';
import Link from 'next/link';
import { FiTrash2 } from 'react-icons/fi';

export default function CartPage() {
  const dispatch = useDispatch();
  const { items, total } = useSelector((state: RootState) => state.cart);

  const handleRemove = (itemId: string) => {
    dispatch(removeFromCart(itemId));
  };

  const handleQuantityChange = (itemId: string, quantity: number) => {
    if (quantity > 0) {
      dispatch(updateQuantity({ itemId, quantity }));
    }
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-16">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-gray-600 mb-8">Add some delicious chicken cutlets to get started!</p>
        <Link href="/" className="bg-orange-500 text-white px-8 py-3 rounded-lg inline-block hover:bg-orange-600 transition">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Cart Items */}
      <div className="lg:col-span-2">
        <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.id} className="flex gap-4 bg-white p-4 rounded-lg shadow">
              <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
              <div className="flex-1">
                <h3 className="font-bold text-lg">{item.name}</h3>
                <p className="text-gray-600">${item.price.toFixed(2)}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                  className="px-2 py-1 border rounded hover:bg-gray-100"
                >
                  -
                </button>
                <span className="w-8 text-center">{item.quantity}</span>
                <button
                  onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                  className="px-2 py-1 border rounded hover:bg-gray-100"
                >
                  +
                </button>
              </div>
              <button
                onClick={() => handleRemove(item.id)}
                className="text-red-500 hover:text-red-700"
              >
                <FiTrash2 size={20} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Order Summary */}
      <div className="lg:col-span-1">
        <div className="bg-white p-6 rounded-lg shadow sticky top-4">
          <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
          <div className="space-y-3 border-b pb-4 mb-4">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (10%):</span>
              <span>${(total * 0.1).toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery:</span>
              <span>$5.00</span>
            </div>
          </div>
          <div className="flex justify-between text-xl font-bold mb-6">
            <span>Total:</span>
            <span>${(total * 1.1 + 5).toFixed(2)}</span>
          </div>
          <Link href="/checkout" className="w-full bg-orange-500 text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition block text-center">
            Proceed to Checkout
          </Link>
          <Link href="/" className="w-full mt-2 border border-orange-500 text-orange-500 py-3 rounded-lg font-bold hover:bg-orange-50 transition block text-center">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
