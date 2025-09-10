import { createSlice, PayloadAction } from '@reduxjs/toolkit'

type ScreenState = {
  active: 'LINUX' | 'GITHUB' | 'HOME'
}

// type ScreenState = {
//   active: JSX.Element
// }

const initialState: ScreenState = {
  active: 'HOME'
}

const screenSlice = createSlice({
  name: 'screen',
  initialState,
  reducers: {
    ScreenActive: (
      state,
      action: PayloadAction<'LINUX' | 'GITHUB' | 'HOME'>
    ) => {
      state.active = action.payload
    }
  }
})

export const { ScreenActive } = screenSlice.actions
export default screenSlice.reducer
