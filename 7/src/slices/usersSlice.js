import { createSlice, createEntityAdapter } from "@reduxjs/toolkit";

// BEGIN (write your solution here)
const usersAdapter = createEntityAdapter();

const usersSlice = createSlice({
  name: "users",
  initialState: usersAdapter.getInitialState(),
  reducers: {
    addUsers: usersAdapter.setMany, 
  },
});

export const actions = usersSlice.actions;
export const selectors = usersAdapter.getSelectors((state) => state.users);

export default usersSlice.reducer;
// END
