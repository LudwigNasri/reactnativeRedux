import { configureStore } from "@reduxjs/toolkit";
import authReducers from "../redux/slice";
import postReducers from "../redux/posts"


export const store = configureStore({
   reducer : {
     auth : authReducers,
     post : postReducers
   },
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch