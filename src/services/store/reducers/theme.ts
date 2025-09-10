import { createSlice } from '@reduxjs/toolkit'

type ThemeState = {
  Isdark: boolean
}

const initialState: ThemeState = {
  Isdark: true
}

const ThemeSlice = createSlice({
  name: 'Theme',
  initialState,
  reducers: {
    Toggle: (state) => {
      state.Isdark = !state.Isdark
    }
  }
})

export const { Toggle } = ThemeSlice.actions
export default ThemeSlice.reducer
