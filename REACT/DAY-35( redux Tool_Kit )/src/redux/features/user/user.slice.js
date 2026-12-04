import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
    user: [],
    loading: false,
    error: null,
};

// 1. Export + return data
export const fetchUser = createAsyncThunk(
    "user/fetchUser",
    async (payload, { rejectWithValue }) => {
        try {
            const response = await fetch("https://jsonPlaceholder.typicode.com/users");
            const data = await response.json();
            return data;
        } catch (error) {
            return rejectWithValue("some went wrong")
        }
    });

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {},
    // 2. extraReducers mein 3 cases
    extraReducers: (builder) => {
        builder
            .addCase(fetchUser.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
            })
            .addCase(fetchUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload
            });
    },
});

export default userSlice.reducer;
