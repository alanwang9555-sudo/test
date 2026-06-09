'use client';

import Link from 'next/link';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { FiShoppingCart } from 'react-icons/fi';

export default function Header() {
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const cartCount = cartItems.length;

  return (
    <header className="bg-orange-500 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-3xl">🍗</span>
          <div>
            <h1 className="text-2xl font-bold">Hungriest</h1>
            <p className="text-sm">Chicken Cutlet</p>
          </div>
        </Link>

        <nav className="flex gap-8 items-center">
          <Link href="/" className="hover:text-orange-100 transition">
            Menu
          </Link>
          <Link href="/about" className="hover:text-orange-100 transition">
            About
          </Link>
          <Link href="/contact" className="hover:text-orange-100 transition">
            Contact
          </Link>
          <Link href="/cart" className="relative">
            <FiShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                {cartCount}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
