import { createSlice, createAsyncThunk, createEntityAdapter, PayloadAction, } from "@reduxjs/toolkit"
import { RootState } from "./store"

interface post {
    id: number,
    title: string,
    body: string,
    userId: number
}


interface newPost {
    title: string,
    body: string,
    userId? : number
}

interface editPost {
    postId: number,
    title: string,
    body: string,
}

 interface PostsState{
   loading : boolean,
   error : string | null,
   lastfetched : number | null,
 }

 const Postslice = createEntityAdapter({
    selectId : (post : post) => post.id
 })

const initialState  = Postslice.getInitialState<PostsState>({
    loading : false,
    error : null,
    lastfetched : null
})

export const fetchposts = createAsyncThunk("posts/fetchposts", async (_,{getState}) => {
    const state = getState() as RootState;
    const lastfetched = state.post.lastfetched;
    const now = Date.now()
    const CACHE_DURARION = 1000 * 60 * 60;

    if (lastfetched && now - lastfetched < CACHE_DURARION) {
        return state.post.entities;
    }

    const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=10");
    const data = await response.json();
    return { data , lastfetched : now }
})




const postslice = createSlice({
    name : "posts",
    initialState,
    reducers : {
        createPost : (state, action : PayloadAction<newPost> ) => {
            const id = state.ids.length + 1;
            Postslice.addOne(state, {
                id,
                title : action.payload.title,
                body : action.payload.body,
                userId : action.payload.userId ?? 1
            })
        },
        updatePost : (state, action : PayloadAction<editPost> ) => {
              Postslice.updateOne(state, {
                id : action.payload.postId,
                changes : {
                    title : action.payload.title,
                    body : action.payload.body
                }
            })
        },
        deletePost : (state, action : PayloadAction<number> ) => {
            Postslice.removeOne(state, action.payload)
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
            Postslice.setAll(state, action.payload);
        })
        .addCase(fetchposts.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message || "something went wrong";
        })
    }
})

export const PostSelector = Postslice.getSelectors((state : RootState) => state.post)
export const { createPost, updatePost } = postslice.actions;
export default postslice.reducer;
