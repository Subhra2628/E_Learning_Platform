import {createSlice} from "@reduxjs/toolkit";

const initialState = {
    user: null,
    isAuthenticated: false
};
const authSlice = createSlice({
    name: "auth",

    initialState,
    reducers: {

        // Store user information after login
        setUser: (state, action) => {
            state.user = action.payload;
            state.isAuthenticated = true;
        },

        // Clear user information during logout
        logout: (state) => {
            state.user = null;
            state.isAuthenticated = false;
        }

    }
});

export const { setUser, logout } = authSlice.actions;

export default authSlice.reducer;
