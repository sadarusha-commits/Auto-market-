import { Link } from 'react-router-dom';
import { Car, Menu, User, Search, Gavel } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <Car className="h-8 w-8 text-blue-600" />
              <span className="font-bold text-xl tracking-tight text-gray-900">AutoMarket</span>
            </Link>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <Link to="/buy" className="text-gray-600 hover:text-blue-600 font-medium">Buy Cars</Link>
            <Link to="/auctions" className="text-gray-600 hover:text-blue-600 font-medium flex items-center gap-1">
              <Gavel className="w-4 h-4" /> Auctions
            </Link>
            <Link to="/import" className="text-gray-600 hover:text-blue-600 font-medium">Import</Link>
            <Link to="/sell" className="text-gray-600 hover:text-blue-600 font-medium">Sell</Link>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <button className="p-2 text-gray-600 hover:text-blue-600 transition-colors">
              <Search className="h-5 w-5" />
            </button>
            <Link to="/auth" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 font-medium">
              <User className="h-5 w-5" />
              <span>Sign In</span>
            </Link>
            <Link to="/sell" className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors">
              Post Ad
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-gray-900 focus:outline-none"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/buy" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md">Buy Cars</Link>
            <Link to="/auctions" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md">Live Auctions</Link>
            <Link to="/import" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md">Import Cars</Link>
            <Link to="/sell" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md">Sell Your Car</Link>
            <Link to="/auth" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md">Sign In / Register</Link>
          </div>
        </div>
      )}
    </header>
  );
}
