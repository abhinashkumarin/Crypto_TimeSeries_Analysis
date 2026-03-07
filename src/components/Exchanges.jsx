import React, { useState, useEffect } from 'react';
import millify from 'millify';


const Exchanges = () => {
  const [exchanges, setExchanges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchExchanges = async () => {
      try {
        const res = await fetch('https://api.coingecko.com/api/v3/exchanges?per_page=50&page=1');
        if (!res.ok) throw new Error('Failed to fetch exchanges');
        const data = await res.json();
        setExchanges(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchExchanges();
  }, []);

  if (loading) return <div className="flex justify-center items-center py-20"><div className="w-8 h-8 rounded-full animate-spin" style={{ border: '3px solid var(--border)', borderTopColor: 'var(--accent)' }}></div></div>;

  if (error) {
    return (
      <div className="glass-card p-8 text-center max-w-md mx-auto mt-8">
        <div className="text-4xl mb-4">⚠️</div>
        <h2 className="text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Unable to Load Exchanges</h2>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{error}</p>
        <button
          className="mt-4 px-6 py-2 rounded-lg text-sm font-semibold text-white transition-opacity hover:opacity-80"
          style={{ background: 'var(--accent-gradient)' }}
          onClick={() => window.location.reload()}
        >
          Retry
        </button>
      </div>
    );
  }

  const filteredExchanges = exchanges.filter(ex =>
    ex.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      {/* Header & Search */}
      <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="relative w-full sm:w-80">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: 'var(--text-muted)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search exchanges..."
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
          {filteredExchanges.length} exchanges found
        </p>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block glass-card overflow-hidden">
        {/* Table header */}
        <div
          className="grid grid-cols-12 gap-4 px-6 py-4 text-xs font-semibold uppercase tracking-wider"
          style={{ background: 'var(--bg-surface)', color: 'var(--text-muted)', borderBottom: '1px solid var(--border)' }}
        >
          <div className="col-span-1">#</div>
          <div className="col-span-4">Exchange</div>
          <div className="col-span-2 text-right">Trust Score</div>
          <div className="col-span-3 text-right">24h Volume (BTC)</div>
          <div className="col-span-2 text-right">Country</div>
        </div>

        {/* Table body */}
        {filteredExchanges.map((exchange, i) => (
          <a
            href={exchange.url}
            target="_blank"
            rel="noreferrer"
            key={exchange.id}
            className="grid grid-cols-12 gap-4 px-6 py-4 items-center transition-colors no-underline"
            style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-primary)' }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-card-hover)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <div className="col-span-1 text-sm font-medium" style={{ color: 'var(--text-muted)' }}>{i + 1}</div>
            <div className="col-span-4 flex items-center gap-3">
              <img
                src={exchange.image}
                alt={exchange.name}
                className="w-7 h-7 rounded-full"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
              <span className="font-semibold text-sm">{exchange.name}</span>
            </div>
            <div className="col-span-2 text-right">
              <TrustBadge score={exchange.trust_score} />
            </div>
            <div className="col-span-3 text-right text-sm font-medium">
              {exchange.trade_volume_24h_btc != null ? millify(exchange.trade_volume_24h_btc) : '—'} BTC
            </div>
            <div className="col-span-2 text-right text-sm" style={{ color: 'var(--text-secondary)' }}>
              {exchange.country || '—'}
            </div>
          </a>
        ))}
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-3">
        {filteredExchanges.map((exchange, i) => (
          <a
            href={exchange.url}
            target="_blank"
            rel="noreferrer"
            key={exchange.id}
            className="glass-card glow-hover p-4 flex items-center gap-4 no-underline"
            style={{ color: 'var(--text-primary)' }}
          >
            <span className="text-sm font-bold w-6 text-center" style={{ color: 'var(--text-muted)' }}>{i + 1}</span>
            <img
              src={exchange.image}
              alt={exchange.name}
              className="w-9 h-9 rounded-full flex-shrink-0"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold text-sm truncate">{exchange.name}</span>
                <TrustBadge score={exchange.trust_score} />
              </div>
              <div className="flex items-center gap-3 text-xs" style={{ color: 'var(--text-muted)' }}>
                <span>Vol: {exchange.trade_volume_24h_btc != null ? millify(exchange.trade_volume_24h_btc) : '—'} BTC</span>
                {exchange.country && <span>• {exchange.country}</span>}
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

const TrustBadge = ({ score }) => {
  if (score == null) return <span style={{ color: 'var(--text-muted)' }}>—</span>;
  let color = 'var(--text-muted)';
  let bg = 'rgba(100,100,100,0.15)';
  if (score >= 8) { color = 'var(--green)'; bg = 'var(--green-glow)'; }
  else if (score >= 5) { color = '#f59e0b'; bg = 'rgba(245, 158, 11, 0.15)'; }
  else { color = 'var(--red)'; bg = 'var(--red-glow)'; }

  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold" style={{ color, background: bg }}>
      {score}/10
    </span>
  );
};

export default Exchanges;