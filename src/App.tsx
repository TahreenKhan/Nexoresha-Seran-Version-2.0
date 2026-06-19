import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { AdminDashboard } from './pages/AdminDashboard';
import { Profile } from './pages/Profile';
import { ProductDetailsModal } from './components/ProductDetailsModal';
import type { Perfume } from './data/perfumes';
import { AnimatePresence } from 'framer-motion';
import './App.css';

const MainAppContent: React.FC = () => {
  const { currentRoute, isCartOpen } = useApp();
  const [activePerfume, setActivePerfume] = useState<Perfume | null>(null);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      backgroundColor: '#FCFCFA'
    }}>
      <Navbar />

      {/* Main Page Area */}
      <div style={{ flex: 1 }}>
        {currentRoute === '/admin' ? (
          <AdminDashboard />
        ) : currentRoute === '/profile' ? (
          <Profile />
        ) : currentRoute === '/products' ? (
          <Products onViewDetails={setActivePerfume} />
        ) : (
          <Home onViewDetails={setActivePerfume} />
        )}
      </div>

      <Footer />

      {/* Cart Slider Overlay */}
      <AnimatePresence>
        {isCartOpen && <CartDrawer />}
      </AnimatePresence>

      {/* Inspect Item Details Modal Overlay */}
      <AnimatePresence>
        {activePerfume && (
          <ProductDetailsModal 
            perfume={activePerfume} 
            onClose={() => setActivePerfume(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}

export default App;
