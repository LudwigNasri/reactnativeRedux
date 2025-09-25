// PostsStack.tsx
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Posts from "../screens/posts";
import Post from "../screens/post";
import CreatePost from "../screens/createPost";
import EditPost from "../screens/editPost";
import { PostStackProps } from "../types/navigation";

const Stack = createNativeStackNavigator<PostStackProps>();

export default function PostsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Posts" component={Posts} />
      <Stack.Screen
        name="Post"
        component={Post}
        options={{ headerShown: true }} // back button auto works
      />
       <Stack.Screen
        name="editPost"
        component={EditPost}
        options={{ headerShown: true }} // back button auto works
      />
       <Stack.Screen
        name="createPost"
        component={CreatePost}
        options={{ headerShown: true }} // back button auto works
      />
    </Stack.Navigator>
  );
}
