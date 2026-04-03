import { useState } from 'react';
import { Store, Car, DollarSign, TrendingUp, MessageSquare, Settings, LogOut, Plus, ChevronRight, Star, User } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DealerDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full md:w-64 shrink-0">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden sticky top-24">
              <div className="p-6 border-b border-gray-200 text-center">
                <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Store className="w-10 h-10" />
                </div>
                <h2 className="font-bold text-gray-900 text-lg">Kigali Auto Mart</h2>
                <div className="flex items-center justify-center gap-1 text-yellow-400 mt-1">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm font-medium text-gray-700">4.9 (120 reviews)</span>
                </div>
              </div>
              
              <nav className="p-4 space-y-1">
                <button 
                  onClick={() => setActiveTab('overview')}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'overview' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-5 h-5" /> Overview
                  </div>
                </button>
                <button 
                  onClick={() => setActiveTab('inventory')}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'inventory' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  <div className="flex items-center gap-3">
                    <Car className="w-5 h-5" /> Inventory
                  </div>
                  <span className="bg-gray-100 text-gray-600 py-0.5 px-2 rounded-full text-xs">24</span>
                </button>
                <button 
                  onClick={() => setActiveTab('sales')}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'sales' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  <div className="flex items-center gap-3">
                    <DollarSign className="w-5 h-5" /> Sales & Leads
                  </div>
                  <span className="bg-green-100 text-green-600 py-0.5 px-2 rounded-full text-xs">5</span>
                </button>
                <button 
                  onClick={() => setActiveTab('messages')}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'messages' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  <div className="flex items-center gap-3">
                    <MessageSquare className="w-5 h-5" /> Messages
                  </div>
                  <span className="bg-blue-100 text-blue-600 py-0.5 px-2 rounded-full text-xs">3</span>
                </button>
                <button 
                  onClick={() => setActiveTab('settings')}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'settings' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  <div className="flex items-center gap-3">
                    <Settings className="w-5 h-5" /> Dealership Settings
                  </div>
                </button>
              </nav>
              
              <div className="p-4 border-t border-gray-200">
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors">
                  <LogOut className="w-5 h-5" /> Sign Out
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-grow">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h1 className="text-2xl font-bold text-gray-900">Dealership Overview</h1>
                  <Link to="/sell" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors">
                    <Plus className="w-5 h-5" /> Add Vehicle
                  </Link>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                        <Car className="w-6 h-6" />
                      </div>
                    </div>
                    <span className="text-3xl font-bold text-gray-900 block mb-1">24</span>
                    <h3 className="text-gray-500 font-medium">Active Listings</h3>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                        <DollarSign className="w-6 h-6" />
                      </div>
                    </div>
                    <span className="text-3xl font-bold text-gray-900 block mb-1">12</span>
                    <h3 className="text-gray-500 font-medium">Vehicles Sold (This Month)</h3>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center">
                        <TrendingUp className="w-6 h-6" />
                      </div>
                    </div>
                    <span className="text-3xl font-bold text-gray-900 block mb-1">8.5k</span>
                    <h3 className="text-gray-500 font-medium">Profile Views</h3>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center">
                        <MessageSquare className="w-6 h-6" />
                      </div>
                    </div>
                    <span className="text-3xl font-bold text-gray-900 block mb-1">45</span>
                    <h3 className="text-gray-500 font-medium">Active Leads</h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Recent Leads */}
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                      <h2 className="text-lg font-bold text-gray-900">Recent Leads</h2>
                      <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">View All</button>
                    </div>
                    <div className="divide-y divide-gray-100">
                      <div className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center shrink-0">
                            <User className="w-5 h-5 text-gray-500" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">Sarah M.</p>
                            <p className="text-sm text-gray-500">Interested in 2021 Toyota Hilux</p>
                          </div>
                        </div>
                        <span className="text-xs text-gray-400">2h ago</span>
                      </div>
                      <div className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center shrink-0">
                            <User className="w-5 h-5 text-gray-500" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">David K.</p>
                            <p className="text-sm text-gray-500">Requested price drop on BMW X5</p>
                          </div>
                        </div>
                        <span className="text-xs text-gray-400">5h ago</span>
                      </div>
                    </div>
                  </div>

                  {/* Top Performing Listings */}
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                      <h2 className="text-lg font-bold text-gray-900">Top Listings</h2>
                      <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">View Inventory</button>
                    </div>
                    <div className="divide-y divide-gray-100">
                      <div className="p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors">
                        <img src="https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80&w=200" alt="Car" className="w-20 h-14 object-cover rounded-md" />
                        <div className="flex-grow">
                          <p className="font-medium text-gray-900">2022 Toyota RAV4</p>
                          <p className="text-sm text-gray-500">1,240 views • 12 leads</p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      </div>
                      <div className="p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors">
                        <img src="https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&q=80&w=200" alt="Car" className="w-20 h-14 object-cover rounded-md" />
                        <div className="flex-grow">
                          <p className="font-medium text-gray-900">2020 Mercedes-Benz C-Class</p>
                          <p className="text-sm text-gray-500">980 views • 8 leads</p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab !== 'overview' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-12 text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-2 capitalize">{activeTab.replace('-', ' ')}</h2>
                <p className="text-gray-500">This section is currently under development.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
