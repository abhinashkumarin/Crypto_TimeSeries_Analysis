import React, { useState } from 'react';
import HTMLReactParser from 'html-react-parser';
import { useParams } from 'react-router-dom';
import millify from 'millify';
import {
  MoneyCollectOutlined,
  DollarCircleOutlined,
  FundOutlined,
  ExclamationCircleOutlined,
  StopOutlined,
  TrophyOutlined,
  CheckOutlined,
  NumberOutlined,
  ThunderboltOutlined
} from '@ant-design/icons';

import { useGetCryptoDetailsQuery, useGetCryptoHistoryQuery } from '../services/cryptoApi';

import LineChart from './LineChart';

const CryptoDetails = () => {
  const { coinId } = useParams();
  const [timeperiod, setTimeperiod] = useState('7d');
  const { data, isFetching } = useGetCryptoDetailsQuery(coinId);
  const { data: coinHistory } = useGetCryptoHistoryQuery({ coinId, timeperiod });
  const cryptoDetails = data?.data?.coin;

  if (isFetching) return <div className="flex justify-center items-center py-20"><div className="w-8 h-8 rounded-full animate-spin" style={{ border: '3px solid var(--border)', borderTopColor: 'var(--accent)' }}></div></div>;

  const time = ['3h', '24h', '7d', '30d', '1y', '3m', '3y', '5y'];

  const stats = [
    { title: 'Price to USD', value: `$ ${cryptoDetails?.price && millify(cryptoDetails?.price)}`, icon: <DollarCircleOutlined /> },
    { title: 'Rank', value: cryptoDetails?.rank, icon: <NumberOutlined /> },
    { title: '24h Volume', value: `$ ${cryptoDetails?.volume && millify(cryptoDetails?.volume)}`, icon: <ThunderboltOutlined /> },
    { title: 'Market Cap', value: `$ ${cryptoDetails?.marketCap && millify(cryptoDetails?.marketCap)}`, icon: <DollarCircleOutlined /> },
    { title: 'All-time-high', value: `$ ${cryptoDetails?.allTimeHigh?.price && millify(cryptoDetails?.allTimeHigh?.price)}`, icon: <TrophyOutlined /> },
  ];

  const genericStats = [
    { title: 'Number Of Markets', value: cryptoDetails?.numberOfMarkets, icon: <FundOutlined /> },
    { title: 'Number Of Exchanges', value: cryptoDetails?.numberOfExchanges, icon: <MoneyCollectOutlined /> },
    { title: 'Approved Supply', value: cryptoDetails?.supply?.confirmed ? <CheckOutlined /> : <StopOutlined />, icon: <ExclamationCircleOutlined /> },
    { title: 'Total Supply', value: `$ ${cryptoDetails?.supply?.total && millify(cryptoDetails?.supply?.total)}`, icon: <ExclamationCircleOutlined /> },
    { title: 'Circulating Supply', value: `$ ${cryptoDetails?.supply?.circulating && millify(cryptoDetails?.supply?.circulating)}`, icon: <ExclamationCircleOutlined /> },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8 pb-8" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="flex items-center justify-center gap-3 mb-3">
          {cryptoDetails?.iconUrl && (
            <img src={cryptoDetails.iconUrl} alt={cryptoDetails.name} className="w-10 h-10" />
          )}
          <h1 className="text-2xl sm:text-3xl font-bold gradient-text">
            {cryptoDetails.name} ({cryptoDetails.symbol})
          </h1>
        </div>
        <p className="text-sm max-w-xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
          {cryptoDetails.name} live price in US Dollar (USD). View value statistics, market cap and supply.
        </p>
      </div>

      {/* Time Period Selector */}
      <div className="mb-6 flex flex-wrap gap-2">
        {time.map((t) => (
          <button
            key={t}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
            style={{
              background: timeperiod === t ? 'var(--accent-glow)' : 'var(--bg-card)',
              color: timeperiod === t ? 'var(--accent-light)' : 'var(--text-secondary)',
              border: `1px solid ${timeperiod === t ? 'var(--border-accent)' : 'var(--border)'}`,
            }}
            onClick={() => setTimeperiod(t)}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Chart */}
      <LineChart coinHistory={coinHistory} currentPrice={millify(cryptoDetails?.price)} coinName={cryptoDetails?.name} />

      {/* Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <StatsCard
          title={`${cryptoDetails.name} Value Statistics`}
          subtitle={`An overview showing the statistics of ${cryptoDetails.name}.`}
          stats={stats}
        />
        <StatsCard
          title="Other Stats Info"
          subtitle={`An overview showing the statistics of ${cryptoDetails.name}.`}
          stats={genericStats}
        />
      </div>

      {/* Description & Links */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="glass-card p-5 sm:p-6">
          <h3 className="text-lg font-bold gradient-text mb-4">What is {cryptoDetails.name}?</h3>
          <div className="prose prose-invert prose-sm max-w-none text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {HTMLReactParser(cryptoDetails.description)}
          </div>
        </div>

        <div className="glass-card p-5 sm:p-6">
          <h3 className="text-lg font-bold gradient-text mb-4">{cryptoDetails.name} Links</h3>
          <div className="space-y-1">
            {cryptoDetails.links?.map((link, i) => (
              <div
                key={i}
                className="flex justify-between items-center py-3 px-2 rounded-lg transition-colors"
                style={{ borderBottom: '1px solid var(--border)' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-card-hover)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <span className="text-xs font-medium capitalize" style={{ color: 'var(--text-muted)' }}>{link.type}</span>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-semibold no-underline hover:opacity-80 transition-opacity truncate ml-4 max-w-[60%] text-right"
                  style={{ color: 'var(--accent-light)' }}
                >
                  {link.name}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const StatsCard = ({ title, subtitle, stats }) => (
  <div className="glass-card p-5 sm:p-6">
    <div className="mb-5">
      <h3 className="text-lg font-bold gradient-text mb-1">{title}</h3>
      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{subtitle}</p>
    </div>
    {stats.map(({ icon, title, value }, i) => (
      <div
        className="flex justify-between items-center py-3 px-2 rounded-lg transition-colors"
        key={i}
        style={{ borderBottom: '1px solid var(--border)' }}
        onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-card-hover)'}
        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
      >
        <div className="flex items-center gap-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
          <span style={{ color: 'var(--accent)' }}>{icon}</span>
          <span>{title}</span>
        </div>
        <span className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>{value}</span>
      </div>
    ))}
  </div>
);

export default CryptoDetails;