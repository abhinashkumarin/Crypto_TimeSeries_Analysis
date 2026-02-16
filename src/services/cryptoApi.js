import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const cryptoApiHeaders = {
  'x-rapidapi-key': '264b318412msha140f0738af7111p148b2bjsn69c1ef580f60',
  'x-rapidapi-host': 'coinranking1.p.rapidapi.com',
};

const baseUrl = 'https://coinranking1.p.rapidapi.com';

const createRequest = (url, params) => ({
  url,
  headers: cryptoApiHeaders,
  params,
});

export const cryptoApi = createApi({
  reducerPath: 'cryptoApi',
  baseQuery: fetchBaseQuery({ baseUrl }),
  endpoints: (builder) => ({

    // Get All Cryptos
    getCryptos: builder.query({
      query: (count = 50) =>
        createRequest('/coins', {
          referenceCurrencyUuid: 'yhjMzLPhuIDl',
          timePeriod: '24h',
          limit: count,
          offset: '0',
        }),
    }),

    // Get Single Crypto Details
    getCryptoDetails: builder.query({
      query: (coinId) =>
        createRequest(`/coin/${coinId}`),
    }),

    // Get Crypto Price History
    getCryptoHistory: builder.query({
      query: ({ coinId, timeperiod }) =>
        createRequest(`/coin/${coinId}/history`, {
          timePeriod: timeperiod,
        }),
    }),

  }),
});

export const {
  useGetCryptosQuery,
  useGetCryptoDetailsQuery,
  useGetCryptoHistoryQuery,
} = cryptoApi;
