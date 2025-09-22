import { createAsyncThunk } from "@reduxjs/toolkit"
import { createSlice } from "@reduxjs/toolkit"

interface post {
    id: Number,
    title: string,
    body: string,
    userId: Number
}
 interface postState{
    date : post[],
    loading : boolean,
    error : string | null
 }

const initialState : postState = {
    date : [],
    loading : false,
    error : null
}

export const fetchposts = createAsyncThunk<post[]>(
    "post/fetchposts",
    async () => {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        if (!response.ok) {
            throw new Error("couldnot fetch posts");
        }
        const data = await response.json();
        return data;
    }
)

const postslice = createSlice({
    name : "posts",
    initialState,
    reducers : {},
    extraReducers : (builders) => {
        builders
        .addCase(fetchposts.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(fetchposts.fulfilled, (state, action) => {
            state.loading = false;
            state.date = action.payload;
        })
        .addCase(fetchposts.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message || "something went wrong";
        })
    }
})

export default postslice.reducer;
