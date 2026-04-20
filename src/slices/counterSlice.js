import { createSlice } from "@reduxjs/toolkit"
export const counterSlice = createSlice({

    name: "counter",

    initialState: {
        sanash: 0,
        til: 'uz',
    },

    reducers: {
        qoshish: (state => {
            state.sanash += 1;
        }),
        ayirish: (state => {
            state.sanash -=1;
        }),
        ochirish: (state => {
            state.sanash = 0;
        }),
        tilOzgartirish: (state => {
            state.til = state.til === 'uz' ? 'ru' : 'uz';
        }),
    }
});

export const { qoshish, ayirish, ochirish, tilOzgartirish } = counterSlice.actions;

export default counterSlice.reducer;