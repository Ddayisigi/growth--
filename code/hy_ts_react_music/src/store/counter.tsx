import { createSlice } from '@reduxjs/toolkit';

const counterReducer = createSlice({
  name: 'counter',
  initialState: {
    name: 'wang',
    age: 18
  },
  reducers: {
    changeName(state, action) {
      state.name = action.payload;
    }
  }
});

export const { changeName } = counterReducer.actions;
export default counterReducer.reducer;
