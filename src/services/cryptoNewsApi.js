import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const baseUrl = 'https://newsdata.io/api/1';

const createRequest = (url) => ({ url, params: { apikey: import.meta.env.VITE_APP_NEWS_API_KEY } });

export const cryptoNewsApi = createApi({
  reducerPath: 'cryptoNewsApi',
  baseQuery: fetchBaseQuery({ baseUrl }),
  endpoints: (builder) => ({
    getCryptoNews: builder.query({
      query: ({ newsCategory }) => ({
        url: '/latest',
        params: {
          apikey: import.meta.env.VITE_APP_NEWS_API_KEY,
          q: newsCategory === 'Cryptocurrency' ? 'cryptocurrency OR crypto' : newsCategory,
          language: 'en'
        }
      }),
    }),
  }),
});

export const {
  useGetCryptoNewsQuery,
} = cryptoNewsApi;