const categories = ['Classic Cutlet', 'Spicy Cutlet', 'Premium Cutlet', 'Combo', 'Sides', 'Beverages'];

interface CategoryFilterProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export default function CategoryFilter({ selectedCategory, onSelectCategory }: CategoryFilterProps) {
  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h3 className="font-bold text-lg mb-4">Categories</h3>
      <button
        onClick={() => onSelectCategory('')}
        className={`w-full text-left px-4 py-2 rounded-lg mb-2 transition ${
          selectedCategory === '' ? 'bg-orange-500 text-white' : 'hover:bg-gray-100'
        }`}
      >
        All Items
      </button>
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelectCategory(category)}
          className={`w-full text-left px-4 py-2 rounded-lg mb-2 transition ${
            selectedCategory === category ? 'bg-orange-500 text-white' : 'hover:bg-gray-100'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
