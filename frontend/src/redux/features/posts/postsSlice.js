import { createSlice } from "@reduxjs/toolkit";

const postsSlice = createSlice({
    name: "posts",
    initialState: {
        items: [] // { id, videoUrl, isDeepfake, uploadedAt }
    },
    reducers: {
        ADD_POST(state, action) {
            state.items.unshift(action.payload);
        }
    }
});

export const { ADD_POST } = postsSlice.actions;
export default postsSlice.reducer;
