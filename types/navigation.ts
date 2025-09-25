export type RootStackParams = {
    Login : undefined,
    Register : undefined,
    tabNavigation : undefined
}

export type TabStackProps = {
    Home : { username? : string | null },
    Profile : { username? : string | null , email? : string | null },
    Posts : undefined
}

export type PostStackProps = {
    Posts : undefined,
    Post : { postId : number }
    createPost : undefined,
    editPost : { postId : number }
}
