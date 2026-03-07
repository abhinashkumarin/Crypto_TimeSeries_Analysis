import React, { useEffect, useState } from "react";
import millify from "millify";
import { Link } from "react-router-dom";
import { useGetCryptosQuery } from "../services/cryptoApi";


const Cryptocurrencies = ({ simplified }) => {
  const count = simplified ? 10 : 100;
  const { data: cryptosList, isFetching } = useGetCryptosQuery(count);
  const [cryptos, setCryptos] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (cryptosList?.data?.coins) {
      const filteredData = cryptosList.data.coins.filter((coin) =>
        coin.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setCryptos(filteredData);
    }
  }, [cryptosList, searchTerm]);

  if (isFetching) return <div className="flex justify-center items-center py-20"><div className="w-8 h-8 rounded-full animate-spin" style={{ border: '3px solid var(--border)', borderTopColor: 'var(--accent)' }}></div></div>;

  return (
    <div>
      {!simplified && (
        <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="relative w-full sm:w-80">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: 'var(--text-muted)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search cryptocurrency..."
              className="w-full pl-10 pr-4 py-3 rounded-xl text-sm font-medium outline-none transition-all duration-200"
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                color: 'var(--text-primary)',
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            Showing {cryptos?.length || 0} of {count} cryptocurrencies
          </p>
        </div>
      )}

      <div className="crypto-grid">
        {cryptos?.map((currency) => (
          <Link to={`/crypto/${currency.uuid}`} key={currency.uuid} className="no-underline">
            <div className="glass-card glow-hover gradient-border p-5 h-full">
              <div className="flex justify-between items-center mb-4 pb-3" style={{ borderBottom: '1px solid var(--border)' }}>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold px-2 py-0.5 rounded-md" style={{ background: 'var(--accent-glow)', color: 'var(--accent-light)' }}>
                    #{currency.rank}
                  </span>
                  <span className="font-semibold text-sm truncate" style={{ color: 'var(--text-primary)' }}>{currency.name}</span>
                </div>
                <img className="w-8 h-8 object-contain" src={currency.iconUrl} alt={currency.name} />
              </div>
              <div className="space-y-2.5">
                <div className="flex justify-between text-sm">
                  <span style={{ color: 'var(--text-muted)' }}>Price</span>
                  <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>${millify(currency.price)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span style={{ color: 'var(--text-muted)' }}>Market Cap</span>
                  <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>${millify(currency.marketCap)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span style={{ color: 'var(--text-muted)' }}>24h Change</span>
                  <span className="font-semibold" style={{ color: currency.change > 0 ? 'var(--green)' : 'var(--red)' }}>
                    {currency.change > 0 ? '▲' : '▼'} {currency.change}%
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Cryptocurrencies;