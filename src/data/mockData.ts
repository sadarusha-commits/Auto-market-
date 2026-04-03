export const featuredCars = [
  {
    id: '1',
    make: 'Toyota',
    model: 'Land Cruiser Prado',
    year: 2018,
    price: 45000,
    currency: 'USD',
    mileage: '45,000 km',
    location: 'Kigali, Rwanda',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800',
    badges: ['Hot Deal', 'Verified Seller', 'Inspected']
  },
  {
    id: '2',
    make: 'Mercedes-Benz',
    model: 'C-Class',
    year: 2020,
    price: 32000,
    currency: 'USD',
    mileage: '20,000 km',
    location: 'Nairobi, Kenya',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800',
    badges: ['Verified Seller']
  },
  {
    id: '3',
    make: 'Subaru',
    model: 'Forester',
    year: 2016,
    price: 18000,
    currency: 'USD',
    mileage: '85,000 km',
    location: 'Kampala, Uganda',
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=800',
    badges: ['Hot Deal', 'Inspected']
  },
  {
    id: '4',
    make: 'Toyota',
    model: 'Hilux',
    year: 2021,
    price: 38000,
    currency: 'USD',
    mileage: '15,000 km',
    location: 'Dar es Salaam, Tanzania',
    image: 'https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&q=80&w=800',
    badges: ['Verified Seller', 'Inspected']
  }
];

export const liveAuctions = [
  {
    id: 'a1',
    make: 'BMW',
    model: 'X5',
    year: 2019,
    currentBid: 28500,
    currency: 'USD',
    bidders: 14,
    endTime: new Date(Date.now() + 1000 * 60 * 60 * 2).toISOString(), // 2 hours from now
    image: 'https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&q=80&w=800',
    location: 'Kigali, Rwanda'
  },
  {
    id: 'a2',
    make: 'Toyota',
    model: 'RAV4',
    year: 2022,
    currentBid: 22000,
    currency: 'USD',
    bidders: 8,
    endTime: new Date(Date.now() + 1000 * 60 * 30).toISOString(), // 30 mins from now
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?auto=format&fit=crop&q=80&w=800',
    location: 'Nairobi, Kenya'
  }
];

export const categories = [
  { name: '🔥 Hot Deals', query: 'hot' },
  { name: '🚢 Fresh Imports', query: 'imports' },
  { name: '💰 Cheapest Cars', query: 'cheap' },
  { name: '🔴 Live Auction', query: 'auction' },
  { name: '🏍️ Hot Bikes', query: 'bikes' },
  { name: '🔍 Inspected Cars', query: 'inspected' },
  { name: '✅ Verified Sellers', query: 'verified' },
  { name: '🌍 Ready for Import', query: 'ready' },
  { name: '⚓ At Port in Dar', query: 'port' }
];

export const topDealers = [
  {
    id: 'd1',
    name: 'Kigali Auto Mart',
    rating: 4.9,
    reviews: 124,
    verified: true,
    image: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'd2',
    name: 'East Africa Motors',
    rating: 4.8,
    reviews: 89,
    verified: true,
    image: 'https://images.unsplash.com/photo-1573689705887-bc0763c82af2?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'd3',
    name: 'Premium Imports TZ',
    rating: 4.7,
    reviews: 210,
    verified: true,
    image: 'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&q=80&w=200'
  }
];
