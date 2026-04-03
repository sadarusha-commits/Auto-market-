import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Gavel, MapPin, Clock, Users, ChevronRight, Search, Filter } from 'lucide-react';
import { liveAuctions } from '../data/mockData';

// Reusing CountdownTimer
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

export default function LiveAuctions() {
  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <span className="relative flex h-5 w-5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-5 w-5 bg-red-500"></span>
              </span>
              Live Auctions
            </h1>
            <p className="text-gray-500 mt-2">Bid on premium vehicles in real-time across East Africa.</p>
          </div>
          
          <div className="flex gap-3 w-full md:w-auto">
            <div className="relative flex-grow md:flex-grow-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search auctions..." 
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              />
            </div>
            <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-50 transition-colors">
              <Filter className="w-5 h-5" /> Filters
            </button>
          </div>
        </div>

        {/* Active Auctions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {liveAuctions.map((auction) => (
            <div key={auction.id} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col sm:flex-row">
              <div className="sm:w-2/5 relative h-56 sm:h-auto">
                <img src={auction.image} alt={`${auction.make} ${auction.model}`} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1 shadow-sm">
                  <Gavel className="w-3 h-3" /> LIVE NOW
                </div>
              </div>
              
              <div className="p-6 sm:w-3/5 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-xl text-gray-900">{auction.year} {auction.make} {auction.model}</h3>
                  </div>
                  <p className="text-gray-500 text-sm flex items-center gap-1 mb-4"><MapPin className="w-4 h-4" /> {auction.location}</p>
                  
                  <div className="bg-red-50 rounded-xl p-4 mb-4 border border-red-100">
                    <div className="flex justify-between items-end mb-2">
                      <div>
                        <p className="text-xs text-red-800 font-medium uppercase tracking-wider mb-1">Current Bid</p>
                        <p className="text-3xl font-bold text-red-600">{auction.currency} {auction.currentBid.toLocaleString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-red-800 font-medium uppercase tracking-wider mb-1">Ends In</p>
                        <div className="text-lg">
                          <CountdownTimer endTime={auction.endTime} />
                        </div>
                      </div>
                    </div>
                    <div className="w-full bg-red-200 rounded-full h-1.5 mt-2">
                      <div className="bg-red-600 h-1.5 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2 text-sm text-gray-600 font-medium">
                    <Users className="w-4 h-4" /> {auction.bidders} active bidders
                  </div>
                  <Link to={`/vehicle/${auction.id}`} className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-lg font-bold transition-colors shadow-sm">
                    Place Bid
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Upcoming Auctions */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Upcoming Auctions</h2>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center">
            <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-900 mb-2">More auctions starting soon</h3>
            <p className="text-gray-500 mb-6">We add new premium vehicles to our auction platform every day.</p>
            <button className="bg-white border-2 border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50 px-6 py-2 rounded-lg font-medium transition-colors">
              Notify Me
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
