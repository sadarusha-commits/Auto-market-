import { Ship, ShieldCheck, FileText, Calculator, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ImportCars() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <div className="bg-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Ship className="w-16 h-16 text-blue-500 mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Import Your Dream Car</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
            We handle the entire import process from Japan, UK, or Dubai to East Africa. Transparent pricing, no hidden fees.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors">
            Start Import Request
          </button>
        </div>
      </div>

      {/* How it works */}
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">How Our Import Service Works</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center relative">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 font-bold">1</div>
            <h3 className="font-bold text-gray-900 mb-2">Select Vehicle</h3>
            <p className="text-sm text-gray-600">Choose from our global partner inventory or send us a link to a car you found.</p>
            <ArrowRight className="hidden md:block absolute -right-4 top-1/2 text-gray-300 w-8 h-8" />
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center relative">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 font-bold">2</div>
            <h3 className="font-bold text-gray-900 mb-2">Get Quote</h3>
            <p className="text-sm text-gray-600">Receive a transparent quote including shipping, taxes, and our service fee.</p>
            <ArrowRight className="hidden md:block absolute -right-4 top-1/2 text-gray-300 w-8 h-8" />
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center relative">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 font-bold">3</div>
            <h3 className="font-bold text-gray-900 mb-2">Secure Payment</h3>
            <p className="text-sm text-gray-600">Pay securely into our escrow account. Funds are released only upon delivery.</p>
            <ArrowRight className="hidden md:block absolute -right-4 top-1/2 text-gray-300 w-8 h-8" />
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 font-bold">4</div>
            <h3 className="font-bold text-gray-900 mb-2">Delivery</h3>
            <p className="text-sm text-gray-600">We handle customs clearance and deliver the car to your doorstep.</p>
          </div>
        </div>
      </div>

      {/* Calculator (Mock) */}
      <div className="bg-white py-20 border-y border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <Calculator className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Import Duty Calculator</h2>
            <p className="text-gray-600">Estimate the total cost of importing your vehicle to East Africa.</p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 border border-gray-200">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Destination Country</label>
                <select className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                  <option>Rwanda</option>
                  <option>Kenya</option>
                  <option>Uganda</option>
                  <option>Tanzania</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Value (CIF in USD)</label>
                <input type="number" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="e.g. 15000" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Engine Capacity (cc)</label>
                <input type="number" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="e.g. 2000" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Year of Manufacture</label>
                <select className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                  <option>2020 or newer</option>
                  <option>2015 - 2019</option>
                  <option>Older than 2015</option>
                </select>
              </div>
            </div>
            
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-bold transition-colors mb-6">
              Calculate Estimate
            </button>

            <div className="bg-white p-6 rounded-xl border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-4 text-center">Estimated Breakdown</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Vehicle CIF Value</span>
                  <span>$0.00</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Import Duty (25%)</span>
                  <span>$0.00</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Excise Duty (20%)</span>
                  <span>$0.00</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>VAT (18%)</span>
                  <span>$0.00</span>
                </div>
                <div className="border-t border-gray-200 pt-3 mt-3 flex justify-between font-bold text-lg text-gray-900">
                  <span>Estimated Total</span>
                  <span className="text-blue-600">$0.00</span>
                </div>
              </div>
              <p className="text-xs text-gray-500 text-center mt-4">*This is an estimate. Actual duties may vary based on customs valuation.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
