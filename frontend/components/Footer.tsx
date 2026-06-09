export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Hungriest Chicken Cutlet</h3>
            <p className="text-gray-400">Serving the crispiest fried chicken cutlets in town!</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/" className="hover:text-white transition">Menu</a></li>
              <li><a href="/about" className="hover:text-white transition">About</a></li>
              <li><a href="/contact" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Hours</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Mon-Thu: 11AM - 10PM</li>
              <li>Fri-Sat: 11AM - 11PM</li>
              <li>Sun: 12PM - 9PM</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>📞 (555) 123-4567</li>
              <li>📧 info@hungriest.com</li>
              <li>📍 123 Main St, Foodville</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Hungriest Chicken Cutlet. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
