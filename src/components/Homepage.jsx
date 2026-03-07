import React from 'react';
import millify from 'millify';
import { Link } from 'react-router-dom';
import { useGetCryptosQuery } from '../services/cryptoApi';
import { Cryptocurrencies, News } from '../components';

const Homepage = () => {
  const { data, isFetching } = useGetCryptosQuery(10);
  const globalStats = data?.data?.stats;
  const topCoins = data?.data?.coins;

  // Don't show loader here - App handles it
  if (isFetching) return null;

  // Get top gainers and losers
  const sortedByChange = topCoins ? [...topCoins].sort((a, b) => Number(b.change) - Number(a.change)) : [];
  const topGainers = sortedByChange.slice(0, 3);
  const topLosers = sortedByChange.slice(-3).reverse();

  const stats = [
    { title: 'Total Cryptos', value: globalStats?.total ? globalStats.total.toLocaleString() : 'N/A', icon: '🪙' },
    { title: 'Total Exchanges', value: globalStats?.totalExchanges ? millify(globalStats.totalExchanges) : 'N/A', icon: '🏦' },
    { title: 'Market Cap', value: globalStats?.totalMarketCap ? `$${millify(globalStats.totalMarketCap)}` : 'N/A', icon: '📊' },
    { title: '24h Volume', value: globalStats?.total24hVolume ? `$${millify(globalStats.total24hVolume)}` : 'N/A', icon: '📈' },
    { title: 'Total Markets', value: globalStats?.totalMarkets ? millify(globalStats.totalMarkets) : 'N/A', icon: '🌐' },
  ];

  return (
    <div className="space-y-10">
      {/* === MARKET OVERVIEW HERO === */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold mb-6">
          <span className="gradient-text">Crypto Market Today</span>
        </h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="glass-card glow-hover p-4 sm:p-5"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{stat.icon}</span>
                <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>{stat.title}</span>
              </div>
              <p className="text-lg sm:text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{stat.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* === TOP MOVERS === */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Top Gainers */}
        <div className="glass-card p-5" style={{ borderTop: '2px solid var(--green)' }}>
          <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: 'var(--green)' }}>
            <span>🚀</span> Top Gainers (24h)
          </h3>
          <div className="space-y-3">
            {topGainers.map((coin) => (
              <Link to={`/crypto/${coin.uuid}`} key={coin.uuid} className="flex items-center justify-between py-2 px-3 rounded-lg transition-colors no-underline" style={{ color: 'var(--text-primary)' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-card-hover)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <div className="flex items-center gap-3">
                  <img src={coin.iconUrl} alt={coin.name} className="w-7 h-7 rounded-full" />
                  <div>
                    <span className="font-semibold text-sm">{coin.name}</span>
                    <span className="text-xs ml-2" style={{ color: 'var(--text-muted)' }}>{coin.symbol}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">${millify(coin.price)}</p>
                  <p className="text-xs font-semibold" style={{ color: 'var(--green)', textShadow: '0 0 10px var(--green-glow)' }}>+{coin.change}%</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Top Losers */}
        <div className="glass-card p-5" style={{ borderTop: '2px solid var(--red)' }}>
          <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: 'var(--red)' }}>
            <span>📉</span> Top Losers (24h)
          </h3>
          <div className="space-y-3">
            {topLosers.map((coin) => (
              <Link to={`/crypto/${coin.uuid}`} key={coin.uuid} className="flex items-center justify-between py-2 px-3 rounded-lg transition-colors no-underline" style={{ color: 'var(--text-primary)' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-card-hover)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <div className="flex items-center gap-3">
                  <img src={coin.iconUrl} alt={coin.name} className="w-7 h-7 rounded-full" />
                  <div>
                    <span className="font-semibold text-sm">{coin.name}</span>
                    <span className="text-xs ml-2" style={{ color: 'var(--text-muted)' }}>{coin.symbol}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">${millify(coin.price)}</p>
                  <p className="text-xs font-semibold" style={{ color: 'var(--red)', textShadow: '0 0 10px var(--red-glow)' }}>{coin.change}%</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* === TOP 10 CRYPTOCURRENCIES === */}
      <div>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5 gap-2">
          <h2 className="text-xl sm:text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
            Top 10 Cryptocurrencies
          </h2>
          <Link to="/cryptocurrencies" className="text-sm font-semibold no-underline transition-opacity hover:opacity-80" style={{ color: 'var(--accent-light)' }}>
            Show All →
          </Link>
        </div>
        <Cryptocurrencies simplified />
      </div>

      {/* === LATEST NEWS === */}
      <div>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5 gap-2">
          <h2 className="text-xl sm:text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
            Latest Crypto News
          </h2>
          <Link to="/news" className="text-sm font-semibold no-underline transition-opacity hover:opacity-80" style={{ color: 'var(--accent-light)' }}>
            Show All →
          </Link>
        </div>
        <News simplified />
      </div>
    </div>
  );
};

export default Homepage;