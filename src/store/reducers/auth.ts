import { createSlice } from '@reduxjs/toolkit'

const initialState: { isLoggedIn: boolean; token: string } = {
  isLoggedIn: false,
  token: ''
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {}
})

export default authSlice.reducer
