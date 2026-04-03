import { Link } from 'react-router-dom';
import { Search, ShieldCheck, Truck, CreditCard, Clock, ChevronRight, Gavel, MapPin, CheckCircle } from 'lucide-react';
import { featuredCars, liveAuctions, categories, topDealers } from '../data/mockData';
import { useState, useEffect } from 'react';

// Countdown Timer Component
const CountdownTimer = ({ endTime }: { endTime: string }) => {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const end = new Date(endTime).getTime();
      const distance = end - now;

      if (distance < 0) {
        clearInterval(interval);
        setTimeLeft('EXPIRED');
        return;
      }

      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
    }, 1000);

    return () => clearInterval(interval);
  }, [endTime]);

  return <span className="font-mono font-bold text-red-600">{timeLeft}</span>;
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative bg-gray-900 text-white">
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=2000" 
            alt="Cars at port" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
              Buy, Sell & Auction Cars Across East Africa
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 font-medium">
              Trusted, Verified, Fast
            </p>
            
            <div className="flex flex-wrap gap-4 mb-12">
              <Link to="/buy" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold text-lg transition-colors">
                Browse Cars
              </Link>
              <Link to="/sell" className="bg-white hover:bg-gray-100 text-gray-900 px-6 py-3 rounded-lg font-semibold text-lg transition-colors">
                Sell Your Car
              </Link>
              <Link to="/auctions" className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold text-lg transition-colors flex items-center gap-2">
                <Gavel className="w-5 h-5" /> Join Live Auction
              </Link>
            </div>

            {/* Search Bar */}
            <div className="bg-white rounded-xl p-4 shadow-xl max-w-4xl">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <select className="bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-3">
                  <option>Any Make</option>
                  <option>Toyota</option>
                  <option>Mercedes-Benz</option>
                  <option>BMW</option>
                </select>
                <select className="bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-3">
                  <option>Any Model</option>
                </select>
                <select className="bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-3">
                  <option>Max Price</option>
                  <option>$10,000</option>
                  <option>$20,000</option>
                  <option>$50,000</option>
                </select>
                <select className="bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-3">
                  <option>Location</option>
                  <option>Rwanda</option>
                  <option>Kenya</option>
                  <option>Uganda</option>
                  <option>Tanzania</option>
                </select>
                <button className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold p-3 flex items-center justify-center gap-2 transition-colors">
                  <Search className="w-5 h-5" /> Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST BAR */}
      <section className="bg-white border-b border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-x divide-gray-200">
            <div className="flex flex-col items-center justify-center px-4">
              <ShieldCheck className="w-8 h-8 text-blue-600 mb-2" />
              <span className="font-semibold text-gray-900">Verified Sellers</span>
            </div>
            <div className="flex flex-col items-center justify-center px-4">
              <CheckCircle className="w-8 h-8 text-blue-600 mb-2" />
              <span className="font-semibold text-gray-900">Inspected Cars</span>
            </div>
            <div className="flex flex-col items-center justify-center px-4">
              <CreditCard className="w-8 h-8 text-blue-600 mb-2" />
              <span className="font-semibold text-gray-900">Secure Payments</span>
            </div>
            <div className="flex flex-col items-center justify-center px-4">
              <Truck className="w-8 h-8 text-blue-600 mb-2" />
              <span className="font-semibold text-gray-900">Fast Delivery</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED CATEGORIES */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto pb-4 hide-scrollbar gap-4 mb-8">
            {categories.map((cat, idx) => (
              <button key={idx} className="whitespace-nowrap bg-white border border-gray-200 hover:border-blue-500 hover:text-blue-600 px-6 py-3 rounded-full font-medium text-gray-700 shadow-sm transition-all">
                {cat.name}
              </button>
            ))}
          </div>

          <div className="flex justify-between items-end mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Featured Listings</h2>
            <Link to="/buy" className="text-blue-600 font-medium hover:text-blue-800 flex items-center">
              View All <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCars.map((car) => (
              <Link to={`/vehicle/${car.id}`} key={car.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-gray-100 group">
                <div className="relative h-48 overflow-hidden">
                  <img src={car.image} alt={`${car.make} ${car.model}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute top-2 left-2 flex flex-col gap-1">
                    {car.badges.map((badge, idx) => (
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
                <div className="p-4">
                  <h3 className="font-bold text-lg text-gray-900 mb-1">{car.year} {car.make} {car.model}</h3>
                  <p className="text-2xl font-bold text-blue-600 mb-3">{car.currency} {car.price.toLocaleString()}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500 border-t border-gray-100 pt-3">
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {car.mileage}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {car.location.split(',')[0]}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. LIVE AUCTION PREVIEW */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                <span className="relative flex h-4 w-4">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span>
                </span>
                Live Auctions
              </h2>
              <p className="text-gray-500 mt-2">Bid on premium vehicles in real-time</p>
            </div>
            <Link to="/auctions" className="text-red-600 font-medium hover:text-red-800 flex items-center">
              View All Auctions <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {liveAuctions.map((auction) => (
              <div key={auction.id} className="flex flex-col sm:flex-row bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                <div className="sm:w-2/5 relative h-48 sm:h-auto">
                  <img src={auction.image} alt={`${auction.make} ${auction.model}`} className="w-full h-full object-cover" />
                  <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded flex items-center gap-1 shadow-sm">
                    <Gavel className="w-3 h-3" /> Live
                  </div>
                </div>
                <div className="p-6 sm:w-3/5 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-xl text-gray-900 mb-1">{auction.year} {auction.make} {auction.model}</h3>
                    <p className="text-gray-500 text-sm flex items-center gap-1 mb-4"><MapPin className="w-4 h-4" /> {auction.location}</p>
                    
                    <div className="bg-gray-50 rounded-lg p-3 mb-4 flex justify-between items-center border border-gray-100">
                      <div>
                        <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">Current Bid</p>
                        <p className="text-2xl font-bold text-gray-900">{auction.currency} {auction.currentBid.toLocaleString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">Ends In</p>
                        <CountdownTimer endTime={auction.endTime} />
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500 font-medium">{auction.bidders} active bidders</span>
                    <Link to={`/vehicle/${auction.id}`} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                      Join Auction
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">How It Works</h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">The simplest and safest way to buy, sell, or import a vehicle in East Africa.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center relative">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">1</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Search or List a Car</h3>
              <p className="text-gray-600">Find your dream car from our verified listings or list your own vehicle in minutes.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center relative">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">2</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Buy / Bid / Sell</h3>
              <p className="text-gray-600">Purchase directly, participate in live auctions, or negotiate with buyers securely.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center relative">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">3</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Secure Payment & Delivery</h3>
              <p className="text-gray-600">Complete the transaction safely through our escrow service and get your car delivered.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. VERIFIED SELLERS SECTION */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Top Verified Sellers</h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">Buy with confidence from our network of thoroughly vetted and highly rated dealers.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {topDealers.map((dealer) => (
              <div key={dealer.id} className="bg-gray-50 rounded-xl p-6 flex items-center gap-4 border border-gray-100 hover:border-blue-300 transition-colors cursor-pointer">
                <img src={dealer.image} alt={dealer.name} className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm" />
                <div>
                  <h3 className="font-bold text-gray-900 flex items-center gap-1">
                    {dealer.name} <ShieldCheck className="w-4 h-4 text-blue-600" />
                  </h3>
                  <div className="flex items-center gap-2 text-sm mt-1">
                    <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded font-medium">{dealer.rating} ★</span>
                    <span className="text-gray-500">{dealer.reviews} reviews</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHY AUTOMARKET */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose AutoMarket?</h2>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="bg-blue-600/20 p-3 rounded-lg text-blue-400 shrink-0">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">No Middlemen</h3>
                    <p className="text-gray-400">Connect directly with verified sellers and buyers. We eliminate unnecessary broker fees.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-blue-600/20 p-3 rounded-lg text-blue-400 shrink-0">
                    <CreditCard className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Transparent Pricing</h3>
                    <p className="text-gray-400">What you see is what you pay. Full breakdown of import duties, taxes, and delivery costs.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-blue-600/20 p-3 rounded-lg text-blue-400 shrink-0">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Verified Listings</h3>
                    <p className="text-gray-400">Every vehicle undergoes a strict verification process to prevent fraud and ensure quality.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-blue-600/20 p-3 rounded-lg text-blue-400 shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Regional Access</h3>
                    <p className="text-gray-400">Seamlessly buy, sell, or import across Rwanda, Kenya, Uganda, and Tanzania.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=1000" alt="Happy car buyer" className="rounded-2xl shadow-2xl" />
              <div className="absolute -bottom-6 -left-6 bg-white text-gray-900 p-6 rounded-xl shadow-xl max-w-xs hidden md:block">
                <p className="font-bold text-2xl text-blue-600 mb-1">10,000+</p>
                <p className="text-sm font-medium text-gray-600">Vehicles sold across East Africa</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CTA SECTION */}
      <section className="py-20 bg-blue-600 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to find your next vehicle?</h2>
          <p className="text-xl text-blue-100 mb-10">Join thousands of satisfied buyers and sellers on East Africa's fastest-growing auto platform.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/sell" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg transition-colors shadow-lg">
              Start Selling Today
            </Link>
            <Link to="/auctions" className="bg-gray-900 text-white hover:bg-gray-800 px-8 py-4 rounded-lg font-bold text-lg transition-colors shadow-lg border border-gray-800">
              Join Live Auctions Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
