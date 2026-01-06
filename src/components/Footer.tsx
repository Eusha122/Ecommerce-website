import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Emart</h3>
            <p className="text-gray-300 mb-4">
              Your trusted online shopping destination for quality products at great prices.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-white">
                Facebook
              </a>
              <a href="#" className="text-gray-300 hover:text-white">
                Twitter
              </a>
              <a href="#" className="text-gray-300 hover:text-white">
                Instagram
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/products" className="text-gray-300 hover:text-white">All Products</Link></li>
              <li><Link to="/products?category=electronics" className="text-gray-300 hover:text-white">Electronics</Link></li>
              <li><Link to="/products?category=clothing" className="text-gray-300 hover:text-white">Clothing</Link></li>
              <li><Link to="/products?category=home" className="text-gray-300 hover:text-white">Home & Garden</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2">
              <li><Link to="#" className="text-gray-300 hover:text-white">Contact Us</Link></li>
              <li><Link to="#" className="text-gray-300 hover:text-white">Shipping Info</Link></li>
              <li><Link to="#" className="text-gray-300 hover:text-white">Returns</Link></li>
              <li><Link to="#" className="text-gray-300 hover:text-white">FAQ</Link></li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="text-lg font-semibold mb-4">My Account</h4>
            <ul className="space-y-2">
              <li><Link to="/profile" className="text-gray-300 hover:text-white">Profile</Link></li>
              <li><Link to="/orders" className="text-gray-300 hover:text-white">Orders</Link></li>
              <li><Link to="/wishlist" className="text-gray-300 hover:text-white">Wishlist</Link></li>
              <li><Link to="/login" className="text-gray-300 hover:text-white">Login</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © 2024 Emart. All rights reserved. | 
            <Link to="#" className="hover:text-white ml-2">Privacy Policy</Link> | 
            <Link to="#" className="hover:text-white ml-2">Terms of Service</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}