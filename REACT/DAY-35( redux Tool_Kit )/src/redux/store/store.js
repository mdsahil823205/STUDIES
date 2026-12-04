import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counterSlice";
import userReducer from "../features/user/user.slice";
const store = configureStore({
  reducer: {
    counter: counterReducer,
    userReducer,
  },
});

export default store;
