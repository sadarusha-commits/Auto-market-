import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, MapPin, Clock } from 'lucide-react';

const mockBikes = [
  {
    id: 'b1',
    make: 'Yamaha',
    model: 'MT-07',
    year: 2021,
    price: 7500,
    currency: 'USD',
    mileage: '12,000 km',
    location: 'Kigali, Rwanda',
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800',
    badges: ['Hot Deal', 'Verified Seller']
  },
  {
    id: 'b2',
    make: 'Honda',
    model: 'CBR600RR',
    year: 2019,
    price: 8200,
    currency: 'USD',
    mileage: '18,000 km',
    location: 'Nairobi, Kenya',
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=800',
    badges: ['Inspected']
  },
  {
    id: 'b3',
    make: 'Kawasaki',
    model: 'Ninja 400',
    year: 2022,
    price: 5500,
    currency: 'USD',
    mileage: '5,000 km',
    location: 'Kampala, Uganda',
    image: 'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&q=80&w=800',
    badges: ['Verified Seller', 'Inspected']
  }
];

export default function Bikes() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Motorcycles</h1>
            <p className="text-gray-500 mt-2">Find the perfect bike from our verified sellers.</p>
          </div>
          
          <div className="flex gap-3 w-full md:w-auto">
            <div className="relative flex-grow md:flex-grow-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search make, model..." 
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="md:hidden bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-50 transition-colors"
            >
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className={`w-full md:w-64 shrink-0 ${isFilterOpen ? 'block' : 'hidden md:block'}`}>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-gray-900 flex items-center gap-2">
                  <Filter className="w-4 h-4" /> Filters
                </h2>
                <button className="text-sm text-blue-600 hover:text-blue-800">Clear All</button>
              </div>

              <div className="space-y-6">
                {/* Make */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Make</h3>
                  <select className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 p-2.5">
                    <option>Any Make</option>
                    <option>Yamaha</option>
                    <option>Honda</option>
                    <option>Kawasaki</option>
                    <option>Suzuki</option>
                    <option>TVS</option>
                    <option>Bajaj</option>
                  </select>
                </div>

                {/* Type */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Type</h3>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500" />
                      <span className="text-sm text-gray-700">Sport</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500" />
                      <span className="text-sm text-gray-700">Cruiser</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500" />
                      <span className="text-sm text-gray-700">Dirt Bike</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500" />
                      <span className="text-sm text-gray-700">Commuter</span>
                    </label>
                  </div>
                </div>

                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-colors">
                  Apply Filters
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-grow">
            <div className="flex justify-between items-center mb-6">
              <p className="text-gray-600">Showing <span className="font-bold text-gray-900">42</span> motorcycles</p>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">Sort by:</span>
                <select className="bg-white border border-gray-200 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 p-2">
                  <option>Recommended</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest Arrivals</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...mockBikes, ...mockBikes].map((bike, index) => (
                <Link to={`/vehicle/${bike.id}`} key={`${bike.id}-${index}`} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-gray-100 group flex flex-col">
                  <div className="relative h-48 overflow-hidden shrink-0">
                    <img src={bike.image} alt={`${bike.make} ${bike.model}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className="absolute top-2 left-2 flex flex-col gap-1">
                      {bike.badges.map((badge, idx) => (
                        <span key={idx} className={`text-xs font-bold px-2 py-1 rounded shadow-sm ${
                          badge === 'Hot Deal' ? 'bg-red-500 text-white' : 
                          badge === 'Verified Seller' ? 'bg-blue-500 text-white' : 
                          'bg-green-500 text-white'
                        }`}>
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="p-4 flex flex-col flex-grow">
                    <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-1">{bike.year} {bike.make} {bike.model}</h3>
                    <p className="text-2xl font-bold text-blue-600 mb-3">{bike.currency} {bike.price.toLocaleString()}</p>
                    <div className="mt-auto">
                      <div className="flex items-center justify-between text-sm text-gray-500 border-t border-gray-100 pt-3">
                        <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {bike.mileage}</span>
                        <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {bike.location.split(',')[0]}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
