import { configureStore } from '@reduxjs/toolkit'

import api from '../api'
import screenReducer from './reducers/screen'
import themeReducer from './reducers/theme'

export const Store = configureStore({
  reducer: {
    screen: screenReducer,
    theme: themeReducer,
    [api.reducerPath]: api.reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware)
})

export type AppDispatch = typeof Store.dispatch
export type RootReducer = ReturnType<typeof Store.getState>
