import { useState } from 'react';
import { User, Package, Gavel, Heart, MessageSquare, Settings, LogOut, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function UserDashboard() {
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
                  <User className="w-10 h-10" />
                </div>
                <h2 className="font-bold text-gray-900 text-lg">John Doe</h2>
                <p className="text-sm text-gray-500">Member since 2024</p>
              </div>
              
              <nav className="p-4 space-y-1">
                <button 
                  onClick={() => setActiveTab('overview')}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'overview' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  <div className="flex items-center gap-3">
                    <User className="w-5 h-5" /> Overview
                  </div>
                </button>
                <button 
                  onClick={() => setActiveTab('purchases')}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'purchases' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  <div className="flex items-center gap-3">
                    <Package className="w-5 h-5" /> My Purchases
                  </div>
                </button>
                <button 
                  onClick={() => setActiveTab('bids')}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'bids' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  <div className="flex items-center gap-3">
                    <Gavel className="w-5 h-5" /> My Bids
                  </div>
                  <span className="bg-red-100 text-red-600 py-0.5 px-2 rounded-full text-xs">2</span>
                </button>
                <button 
                  onClick={() => setActiveTab('saved')}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'saved' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  <div className="flex items-center gap-3">
                    <Heart className="w-5 h-5" /> Saved Cars
                  </div>
                </button>
                <button 
                  onClick={() => setActiveTab('messages')}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'messages' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  <div className="flex items-center gap-3">
                    <MessageSquare className="w-5 h-5" /> Messages
                  </div>
                  <span className="bg-blue-100 text-blue-600 py-0.5 px-2 rounded-full text-xs">1</span>
                </button>
                <button 
                  onClick={() => setActiveTab('settings')}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'settings' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  <div className="flex items-center gap-3">
                    <Settings className="w-5 h-5" /> Settings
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
                <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                        <Package className="w-6 h-6" />
                      </div>
                      <span className="text-2xl font-bold text-gray-900">1</span>
                    </div>
                    <h3 className="text-gray-500 font-medium">Active Orders</h3>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center">
                        <Gavel className="w-6 h-6" />
                      </div>
                      <span className="text-2xl font-bold text-gray-900">2</span>
                    </div>
                    <h3 className="text-gray-500 font-medium">Active Bids</h3>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                        <Heart className="w-6 h-6" />
                      </div>
                      <span className="text-2xl font-bold text-gray-900">5</span>
                    </div>
                    <h3 className="text-gray-500 font-medium">Saved Cars</h3>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                    <h2 className="text-lg font-bold text-gray-900">Recent Activity</h2>
                    <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">View All</button>
                  </div>
                  <div className="divide-y divide-gray-100">
                    <div className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-red-100 text-red-600 rounded-lg flex items-center justify-center shrink-0">
                          <Gavel className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">You placed a bid of $22,500</p>
                          <p className="text-sm text-gray-500">2022 Toyota RAV4 • 2 hours ago</p>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center shrink-0">
                          <MessageSquare className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">New message from Kigali Auto Mart</p>
                          <p className="text-sm text-gray-500">Regarding 2018 Land Cruiser Prado • 1 day ago</p>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400" />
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
