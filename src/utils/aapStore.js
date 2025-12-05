import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice"

export const aapStore = configureStore({
    reducer:{
        user:userReducer
    }
})