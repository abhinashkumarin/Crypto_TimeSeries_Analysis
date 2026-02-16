import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const baseUrl = 'https://api.scrapingdog.com';

const createRequest = (url) => ({ url, params: { api_key: import.meta.env.VITE_APP_NEWS_API_KEY } });

export const cryptoNewsApi = createApi({
  reducerPath: 'cryptoNewsApi',
  baseQuery: fetchBaseQuery({ baseUrl }),
  endpoints: (builder) => ({
    getCryptoNews: builder.query({
      query: ({ newsCategory, count }) => ({
        url: '/bing/search',
        params: {
          api_key: import.meta.env.VITE_APP_NEWS_API_KEY,
          query: newsCategory,
          count
        }
      }),
    }),
  }),
});

export const {
  useGetCryptoNewsQuery,
} = cryptoNewsApi;