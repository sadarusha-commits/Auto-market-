import { useState } from 'react';
import { Upload, ShieldCheck, CheckCircle, AlertCircle } from 'lucide-react';

export default function SellCar() {
  const [step, setStep] = useState(1);

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Sell Your Car Safely</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Reach thousands of buyers across East Africa. All listings are verified to ensure a safe marketplace.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 -z-10"></div>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-blue-600 -z-10 transition-all duration-300" style={{ width: `${(step - 1) * 50}%` }}></div>
            
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border-4 ${step >= 1 ? 'bg-blue-600 border-blue-100 text-white' : 'bg-white border-gray-200 text-gray-400'}`}>1</div>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border-4 ${step >= 2 ? 'bg-blue-600 border-blue-100 text-white' : 'bg-white border-gray-200 text-gray-400'}`}>2</div>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border-4 ${step >= 3 ? 'bg-blue-600 border-blue-100 text-white' : 'bg-white border-gray-200 text-gray-400'}`}>3</div>
          </div>
          <div className="flex justify-between text-xs font-medium text-gray-500 mt-2 px-1">
            <span>Vehicle Details</span>
            <span>Photos & Price</span>
            <span>Verification</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sm:p-8">
          
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Vehicle Information</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Make</label>
                  <select className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <option>Select Make</option>
                    <option>Toyota</option>
                    <option>Mercedes-Benz</option>
                    <option>BMW</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Model</label>
                  <input type="text" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="e.g. Land Cruiser Prado" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Year of Manufacture</label>
                  <select className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <option>Select Year</option>
                    <option>2024</option>
                    <option>2023</option>
                    <option>2022</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mileage (km)</label>
                  <input type="number" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="e.g. 45000" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Transmission</label>
                  <select className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <option>Automatic</option>
                    <option>Manual</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Fuel Type</label>
                  <select className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <option>Petrol</option>
                    <option>Diesel</option>
                    <option>Hybrid</option>
                    <option>Electric</option>
                  </select>
                </div>
              </div>

              <div className="pt-6 flex justify-end">
                <button onClick={() => setStep(2)} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-bold transition-colors">
                  Next Step
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Photos & Pricing</h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Upload Photos (Max 15)</label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                  <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600 font-medium">Click to upload or drag and drop</p>
                  <p className="text-sm text-gray-500 mt-1">PNG, JPG up to 10MB each</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                  <div className="relative">
                    <select className="absolute left-0 top-0 bottom-0 bg-gray-50 border-y border-l border-gray-300 rounded-l-lg px-3 text-gray-700 font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                      <option>USD</option>
                      <option>RWF</option>
                      <option>KES</option>
                      <option>UGX</option>
                      <option>TZS</option>
                    </select>
                    <input type="number" className="w-full border border-gray-300 rounded-lg pl-24 p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="0.00" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Listing Type</label>
                  <select className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <option>Standard Sale</option>
                    <option>Live Auction</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea rows={4} className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="Describe the condition, features, and history of the vehicle..."></textarea>
              </div>

              <div className="pt-6 flex justify-between">
                <button onClick={() => setStep(1)} className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 rounded-lg font-bold transition-colors">
                  Back
                </button>
                <button onClick={() => setStep(3)} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-bold transition-colors">
                  Next Step
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Verification & Publishing</h2>
              
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 mb-6">
                <div className="flex items-start gap-4">
                  <ShieldCheck className="w-8 h-8 text-blue-600 shrink-0" />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Seller Verification Required</h3>
                    <p className="text-sm text-gray-700 mb-4">
                      To maintain a safe marketplace, all listings must be verified before publishing. Verified sellers bypass manual approval.
                    </p>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> Upload ID / Passport</li>
                      <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> Vehicle Registration Document (Logbook)</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <p className="text-sm text-red-800">
                  <strong>Zero Tolerance Policy:</strong> Fraudulent activity will result in immediate listing removal, account suspension, and permanent ban.
                </p>
              </div>

              <div className="pt-6 flex justify-between">
                <button onClick={() => setStep(2)} className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 rounded-lg font-bold transition-colors">
                  Back
                </button>
                <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-bold transition-colors flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5" /> Submit for Verification
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
