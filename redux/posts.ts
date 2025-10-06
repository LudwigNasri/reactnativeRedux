import { createAsyncThunk, PayloadAction } from "@reduxjs/toolkit"
import { createSlice } from "@reduxjs/toolkit"

interface post {
    id: Number,
    title: string,
    body: string,
    userId: Number
}

interface newPost {
    title: string,
    body: string,
    userId? : Number
}

interface editPost {
    postId: Number,
    title: string,
    body: string,
}

 interface postState{
    data : post[],
    loading : boolean,
    error : string | null
 }

const initialState : postState = {
    data : [],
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
    reducers : {
        createPost : (state, action : PayloadAction<newPost> ) => {
            const id = state.data.length + 1;
            const newPost = {
                id,
                title : action.payload.title,
                body : action.payload.body,
                userId: action.payload.userId ?? 1

            }
            state.data.push(newPost);
        },
        updatePost : (state, action : PayloadAction<editPost> ) => {
              const { postId, title, body } = action.payload;
              const post = state.data.find((post) => post.id === postId);

              if (post) {
                post.title = title;
                post.body = body;
              }
        }
    },
    extraReducers : (builders) => {
        builders
        .addCase(fetchposts.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(fetchposts.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload;
        })
        .addCase(fetchposts.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message || "something went wrong";
        })
    }
})

export const { createPost, updatePost } = postslice.actions;
export default postslice.reducer;
