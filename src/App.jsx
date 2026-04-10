import React, { useEffect, useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Exchanges, Homepage, News, Cryptocurrencies, CryptoDetails, Navbar, Loader } from './components';
import { useGetCryptosQuery } from './services/cryptoApi';
import './App.css';

const App = () => {
  const [showLoader, setShowLoader] = useState(true);
  const location = useLocation();

  // Pre-fetch initial data
  useGetCryptosQuery(10);

  useEffect(() => {
    // Show loader on every route change (including initial load)
    setShowLoader(true);

    const timer = setTimeout(() => {
      setShowLoader(false);
    }, 4000); // 4 seconds loader for every page

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen" style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      {showLoader && <Loader />}

      <Navbar />

      {/* Main Content */}
      <main className="flex-1 w-full max-w-350 mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-8 page-enter">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/exchanges" element={<Exchanges />} />
          <Route path="/cryptocurrencies" element={<Cryptocurrencies />} />
          <Route path="/crypto/:coinId" element={<CryptoDetails />} />
          <Route path="/news" element={<News />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }}>
        <div className="max-w-350 mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <h3 className="text-lg font-bold gradient-text mb-1">Crypto_TimeSeries_Analysis</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>© 2026 Crypto_TimeSeries_Analysis Inc. All rights reserved.</p>
            </div>
            <div className="flex gap-6">
              <Link to="/" className="text-sm font-medium hover:opacity-100 transition-opacity" style={{ color: 'var(--text-secondary)' }}>Home</Link>
              <Link to="/cryptocurrencies" className="text-sm font-medium hover:opacity-100 transition-opacity" style={{ color: 'var(--text-secondary)' }}>Cryptocurrencies</Link>
              <Link to="/exchanges" className="text-sm font-medium hover:opacity-100 transition-opacity" style={{ color: 'var(--text-secondary)' }}>Exchanges</Link>
              <Link to="/news" className="text-sm font-medium hover:opacity-100 transition-opacity" style={{ color: 'var(--text-secondary)' }}>News</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
export default App;