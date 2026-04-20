import { configureStore } from "@reduxjs/toolkit";
import sklad from "../slices/counterSlice";

export const store = configureStore({
    reducer:{
        counter:sklad
    }
});