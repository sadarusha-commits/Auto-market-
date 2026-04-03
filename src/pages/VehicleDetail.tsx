import { useParams, Link } from 'react-router-dom';
import { ShieldCheck, MapPin, Clock, Calendar, Settings, Fuel, ChevronLeft, ChevronRight, CheckCircle, AlertCircle, Phone, MessageSquare } from 'lucide-react';
import { useState } from 'react';

// Mock data for a single vehicle
const vehicleData = {
  id: '1',
  make: 'Toyota',
  model: 'Land Cruiser Prado TXL',
  year: 2018,
  price: 45000,
  currency: 'USD',
  mileage: '45,000 km',
  location: 'Kigali, Rwanda',
  transmission: 'Automatic',
  fuelType: 'Diesel',
  engine: '3.0L',
  color: 'Pearl White',
  bodyType: 'SUV',
  drive: '4WD',
  condition: 'Used - Excellent',
  badges: ['Hot Deal', 'Verified Seller', 'Inspected'],
  images: [
    'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1200',
    'https://images.unsplash.com/photo-1550422749-012563f4b62d?auto=format&fit=crop&q=80&w=1200',
    'https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&q=80&w=1200',
    'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=1200',
  ],
  seller: {
    name: 'Kigali Auto Mart',
    rating: 4.9,
    reviews: 124,
    verified: true,
    memberSince: '2020',
    image: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=200'
  },
  inspection: {
    score: 94,
    date: '2026-03-28',
    inspector: 'AutoMarket Certified',
    highlights: ['Clean Title', 'No Accident History', 'Original Paint', 'Engine Excellent']
  },
  priceBreakdown: {
    basePrice: 38000,
    importDuty: 5500,
    registration: 800,
    serviceFee: 700
  }
};

export default function VehicleDetail() {
  const { id } = useParams();
  const [activeImage, setActiveImage] = useState(0);

  const nextImage = () => setActiveImage((prev) => (prev + 1) % vehicleData.images.length);
  const prevImage = () => setActiveImage((prev) => (prev - 1 + vehicleData.images.length) % vehicleData.images.length);

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/buy" className="hover:text-blue-600">Cars</Link>
          <span className="mx-2">/</span>
          <Link to="/buy?make=Toyota" className="hover:text-blue-600">{vehicleData.make}</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 font-medium">{vehicleData.model}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Images & Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-200">
              <div className="relative h-64 sm:h-96 bg-gray-200">
                <img 
                  src={vehicleData.images[activeImage]} 
                  alt={`${vehicleData.make} ${vehicleData.model}`} 
                  className="w-full h-full object-cover"
                />
                <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md transition-colors">
                  <ChevronLeft className="w-6 h-6 text-gray-900" />
                </button>
                <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md transition-colors">
                  <ChevronRight className="w-6 h-6 text-gray-900" />
                </button>
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {vehicleData.badges.map((badge, idx) => (
                    <span key={idx} className={`text-xs font-bold px-3 py-1.5 rounded shadow-sm ${
                      badge === 'Hot Deal' ? 'bg-red-500 text-white' : 
                      badge === 'Verified Seller' ? 'bg-blue-500 text-white' : 
                      'bg-green-500 text-white'
                    }`}>
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex p-4 gap-4 overflow-x-auto hide-scrollbar">
                {vehicleData.images.map((img, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => setActiveImage(idx)}
                    className={`relative w-24 h-16 rounded-lg overflow-hidden shrink-0 border-2 transition-colors ${activeImage === idx ? 'border-blue-600' : 'border-transparent'}`}
                  >
                    <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Specifications */}
            <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Vehicle Specifications</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500">Year</p>
                    <p className="font-semibold text-gray-900">{vehicleData.year}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500">Mileage</p>
                    <p className="font-semibold text-gray-900">{vehicleData.mileage}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Settings className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500">Transmission</p>
                    <p className="font-semibold text-gray-900">{vehicleData.transmission}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Fuel className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500">Fuel Type</p>
                    <p className="font-semibold text-gray-900">{vehicleData.fuelType}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 text-gray-400 mt-0.5 flex items-center justify-center font-bold text-xs border border-gray-400 rounded">V</div>
                  <div>
                    <p className="text-sm text-gray-500">Engine</p>
                    <p className="font-semibold text-gray-900">{vehicleData.engine}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 text-gray-400 mt-0.5 flex items-center justify-center font-bold text-xs border border-gray-400 rounded">4x4</div>
                  <div>
                    <p className="text-sm text-gray-500">Drive</p>
                    <p className="font-semibold text-gray-900">{vehicleData.drive}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Inspection Report */}
            <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 border border-gray-200">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Inspection Report</h2>
                  <p className="text-gray-500 text-sm mt-1">Inspected on {vehicleData.inspection.date} by {vehicleData.inspection.inspector}</p>
                </div>
                <div className="bg-green-100 text-green-800 font-bold text-xl px-4 py-2 rounded-lg flex items-center gap-2">
                  <CheckCircle className="w-6 h-6" /> {vehicleData.inspection.score}/100
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {vehicleData.inspection.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
              <button className="mt-6 text-blue-600 font-medium hover:text-blue-800">View Full Report PDF</button>
            </div>
          </div>

          {/* Right Column: Pricing & Actions */}
          <div className="space-y-6">
            {/* Pricing Card */}
            <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200 sticky top-24">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{vehicleData.year} {vehicleData.make} {vehicleData.model}</h1>
              <p className="text-gray-500 flex items-center gap-1 mb-6"><MapPin className="w-4 h-4" /> {vehicleData.location}</p>
              
              <div className="mb-6">
                <p className="text-sm text-gray-500 font-medium uppercase tracking-wider mb-1">Total Price</p>
                <p className="text-4xl font-bold text-blue-600">{vehicleData.currency} {vehicleData.price.toLocaleString()}</p>
              </div>

              {/* Price Breakdown */}
              <div className="bg-gray-50 rounded-xl p-4 mb-6 border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wider">Price Breakdown</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Base Price</span>
                    <span>{vehicleData.currency} {vehicleData.priceBreakdown.basePrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Estimated Import Duty</span>
                    <span>{vehicleData.currency} {vehicleData.priceBreakdown.importDuty.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Registration</span>
                    <span>{vehicleData.currency} {vehicleData.priceBreakdown.registration.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Service Fee</span>
                    <span>{vehicleData.currency} {vehicleData.priceBreakdown.serviceFee.toLocaleString()}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-2 mt-2 flex justify-between font-bold text-gray-900">
                    <span>Total</span>
                    <span>{vehicleData.currency} {vehicleData.price.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-xl font-bold text-lg transition-colors">
                  Buy Now
                </button>
                <button className="w-full bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 py-3 px-4 rounded-xl font-bold text-lg transition-colors">
                  Make an Offer
                </button>
                <div className="pt-4 flex gap-3">
                  <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-900 py-3 px-4 rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
                    <Phone className="w-5 h-5" /> Call
                  </button>
                  <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-900 py-3 px-4 rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
                    <MessageSquare className="w-5 h-5" /> Chat
                  </button>
                </div>
              </div>

              <div className="mt-6 flex items-start gap-3 text-sm text-gray-500 bg-blue-50 p-4 rounded-xl">
                <AlertCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <p>Your payment is held securely in escrow until you receive and approve the vehicle.</p>
              </div>
            </div>

            {/* Seller Info */}
            <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-4">About the Seller</h3>
              <div className="flex items-center gap-4 mb-4">
                <img src={vehicleData.seller.image} alt={vehicleData.seller.name} className="w-16 h-16 rounded-full object-cover border border-gray-200" />
                <div>
                  <h4 className="font-bold text-gray-900 flex items-center gap-1">
                    {vehicleData.seller.name}
                    {vehicleData.seller.verified && <ShieldCheck className="w-4 h-4 text-blue-600" />}
                  </h4>
                  <p className="text-sm text-gray-500">Member since {vehicleData.seller.memberSince}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm mb-4">
                <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded font-medium">{vehicleData.seller.rating} ★</span>
                <span className="text-gray-500">{vehicleData.seller.reviews} verified reviews</span>
              </div>
              <Link to={`/dealer/${vehicleData.seller.name}`} className="text-blue-600 font-medium hover:text-blue-800 text-sm">
                View all listings from this seller
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
