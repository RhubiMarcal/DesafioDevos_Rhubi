import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

const api = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://www.devosalliance.com/api'
  }),
  endpoints: (builder) => ({
    get: builder.query<ApiResponse, void>({
      query: () => '/kbase'
    })
  })
})

export const { useGetQuery } = api
export default api
