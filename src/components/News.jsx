import React, { useState } from 'react';
import { useGetCryptosQuery } from '../services/cryptoApi';
import { useGetCryptoNewsQuery } from '../services/cryptoNewsApi';


const demoImage = 'https://cryptolinks.com/news/wp-content/uploads/2019/01/Top-5-Cryptocurrency-News-Sites-To-Read-Daily.jpg';

const News = ({ simplified }) => {
  const [newsCategory, setNewsCategory] = useState('Cryptocurrency');
  const { data: cryptoData } = useGetCryptosQuery(100);
  const { data: cryptoNews, isFetching, error } = useGetCryptoNewsQuery({ newsCategory, count: simplified ? 6 : 12 });

  if (isFetching) return <div className="flex justify-center items-center py-20"><div className="w-8 h-8 rounded-full animate-spin" style={{ border: '3px solid var(--border)', borderTopColor: 'var(--accent)' }}></div></div>;
  if (error) return <div className="text-center py-10" style={{ color: 'var(--red)' }}>Failed to load news. Invalid API Key or limit reached.</div>;
  if (!cryptoNews?.results) return <div className="text-center py-10" style={{ color: 'var(--text-muted)' }}>No news available at the moment.</div>;

  return (
    <div className="w-full">
      {!simplified && (
        <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="relative">
            <select
              className="appearance-none pl-4 pr-10 py-3 rounded-xl text-sm font-medium outline-none cursor-pointer transition-all duration-200 min-w-[220px]"
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                color: 'var(--text-primary)',
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
              onChange={(e) => setNewsCategory(e.target.value)}
              value={newsCategory}
            >
              <option value="Cryptocurrency">All Cryptocurrency</option>
              {cryptoData?.data?.coins?.map((currency) => (
                <option value={currency.name} key={currency.name}>{currency.name}</option>
              ))}
            </select>
            <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: 'var(--text-muted)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            Showing news for: <span className="font-semibold" style={{ color: 'var(--accent-light)' }}>{newsCategory}</span>
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {cryptoNews.results?.filter(news => news.link).slice(0, simplified ? 6 : 12).map((news, i) => (
          <a
            href={news.link}
            target="_blank"
            rel="noopener noreferrer"
            key={`${news.article_id || i}`}
            className="glass-card glow-hover overflow-hidden flex flex-col no-underline group"
          >
            {/* Image */}
            <div className="relative h-40 sm:h-44 overflow-hidden">
              <img
                src={news.image_url || demoImage}
                alt="news"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                onError={(e) => { e.target.src = demoImage; }}
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, var(--bg-card), transparent)' }} />
            </div>

            {/* Content */}
            <div className="p-4 sm:p-5 flex flex-col flex-1">
              <h4
                className="font-bold text-sm sm:text-base mb-2 line-clamp-2 leading-snug"
                style={{ color: 'var(--text-primary)' }}
              >
                {news.title}
              </h4>
              <p
                className="text-xs sm:text-sm mb-4 line-clamp-2 flex-1 leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {news.description || 'No description available for this article.'}
              </p>
              <div className="flex justify-between items-center pt-3" style={{ borderTop: '1px solid var(--border)' }}>
                <div className="flex items-center gap-2">
                  <img
                    src={news.source_icon || `https://www.google.com/s2/favicons?domain=${new URL(news.link).hostname}&sz=32`}
                    alt="provider"
                    className="w-4 h-4 rounded-full"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                  <span className="text-xs font-medium truncate max-w-[120px]" style={{ color: 'var(--text-muted)' }}>
                    {news.source_id || new URL(news.link).hostname.replace('www.', '')}
                  </span>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'var(--accent-glow)', color: 'var(--accent-light)' }}>
                  Latest
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default News;
