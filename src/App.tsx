/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import BuyCars from './pages/BuyCars';
import LiveAuctions from './pages/LiveAuctions';
import SellCar from './pages/SellCar';
import ImportCars from './pages/ImportCars';
import Bikes from './pages/Bikes';
import DealerDashboard from './pages/DealerDashboard';
import UserDashboard from './pages/UserDashboard';
import VehicleDetail from './pages/VehicleDetail';
import Auth from './pages/Auth';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="buy" element={<BuyCars />} />
          <Route path="auctions" element={<LiveAuctions />} />
          <Route path="sell" element={<SellCar />} />
          <Route path="import" element={<ImportCars />} />
          <Route path="bikes" element={<Bikes />} />
          <Route path="dealer-dashboard" element={<DealerDashboard />} />
          <Route path="dashboard" element={<UserDashboard />} />
          <Route path="vehicle/:id" element={<VehicleDetail />} />
          <Route path="auth" element={<Auth />} />
        </Route>
      </Routes>
    </Router>
  );
}
