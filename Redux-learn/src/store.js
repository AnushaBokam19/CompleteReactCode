// import { createStore } from "redux";

// const initialState = {
//  user: {
//   username: "Teja",
//   balance: 50000,
//  },
// };

// export const addMoney = (amt) => ({
//  type: "addMoney",
//  payload: amt,
// });

// export const removeMoney = (amt) => ({
//  type: "removeMoney",
//  payload: amt,
// });

// function reducer(state = initialState, action) {
//  switch (action.type) {
//   case "addMoney":
//    return {
//     ...state,
//     user: {
//      ...state.user,
//      balance: state.user.balance + action.payload,
//     },
//    };
//   case "removeMoney":
//    return {
//     ...state,
//     user: {
//      ...state.user,
//      balance: state.user.balance - action.payload,
//     },
//    };
//   default:
//    return state;
//  }
// }

// const store = createStore(reducer);
// export default store;




// -------------------------------------------------------------------------------------
// Modern react toolkit

import { configureStore, createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
 name: "user",
 initialState: {
  username: "Anusha",
  balance: 250000,
 },
 reducers: {
  addMoney: (state, action) => {
   state.balance += action.payload;
  },
  removeMoney: (state, action) => {
   state.balance -= action.payload;
  },
 },
});

export const { addMoney, removeMoney } = userSlice.actions;

const store = configureStore({
 reducer: { user: userSlice.reducer },
});

export default store;
