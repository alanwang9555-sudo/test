'use client';

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MenuGrid from '../components/MenuGrid';
import CategoryFilter from '../components/CategoryFilter';
import { fetchMenuItems } from '../store/menuSlice';
import { RootState } from '../store';

export default function Home() {
  const dispatch = useDispatch();
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const { items, loading } = useSelector((state: RootState) => state.menu);

  useEffect(() => {
    dispatch(fetchMenuItems(selectedCategory) as any);
  }, [selectedCategory, dispatch]);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-500 to-red-600 text-white py-16 mb-8">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">🍗 Hungriest Chicken Cutlet</h1>
          <p className="text-lg md:text-xl mb-6">Delicious, crispy, and irresistible fried chicken cutlets delivered to your door</p>
          <button className="bg-white text-orange-600 px-8 py-3 rounded-lg font-bold hover:bg-orange-50 transition">
            Order Now
          </button>
        </div>
      </section>

      {/* Main Content */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="md:col-span-1">
          <CategoryFilter selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
        </div>

        {/* Menu Items */}
        <div className="md:col-span-3">
          <h2 className="text-3xl font-bold mb-6">Our Menu</h2>
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
            </div>
          ) : (
            <MenuGrid items={items} />
          )}
        </div>
      </div>
    </div>
  );
}
