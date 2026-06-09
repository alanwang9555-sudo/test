'use client';

import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { FiShoppingCart, FiStar } from 'react-icons/fi';

interface MenuItem {
  _id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  ratings: number;
  spicyLevel: string;
  available: boolean;
}

export default function MenuGrid({ items }: { items: MenuItem[] }) {
  const dispatch = useDispatch();

  const handleAddToCart = (item: MenuItem) => {
    dispatch(
      addToCart({
        id: item._id,
        name: item.name,
        price: item.price,
        image: item.imageUrl,
        quantity: 1
      })
    );
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-600 text-lg">No items available in this category</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item) => (
        <div key={item._id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
          <img src={item.imageUrl} alt={item.name} className="w-full h-48 object-cover" />
          <div className="p-4">
            <h3 className="text-xl font-bold mb-2">{item.name}</h3>
            <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.description}</p>
            
            <div className="flex justify-between items-center mb-4">
              <span className="text-2xl font-bold text-orange-500">${item.price.toFixed(2)}</span>
              <div className="flex items-center gap-1">
                <FiStar size={16} className="text-yellow-400" />
                <span className="text-sm font-semibold">{item.ratings}</span>
              </div>
            </div>

            <div className="flex justify-between items-center mb-4">
              <span className="text-xs bg-orange-100 text-orange-700 px-3 py-1 rounded-full">
                {item.spicyLevel}
              </span>
              <span className={`text-xs px-3 py-1 rounded-full ${
                item.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              }`}>
                {item.available ? 'Available' : 'Out of Stock'}
              </span>
            </div>

            <button
              onClick={() => handleAddToCart(item)}
              disabled={!item.available}
              className="w-full bg-orange-500 text-white py-2 rounded-lg font-bold hover:bg-orange-600 transition flex items-center justify-center gap-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              <FiShoppingCart size={18} />
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
