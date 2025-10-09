import React, { useEffect } from "react";
import { View, Text, FlatList, ActivityIndicator,  Pressable } from "react-native";
import { globalStyles } from "../style/globalcss";
import { fetchposts } from "../redux/posts";
import { useDispatch, useSelector } from "react-redux";
import { RootState , AppDispatch } from "../redux/store";
import { PostStackProps } from "../types/navigation";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { PostSelector } from "../redux/posts";

type props = NativeStackScreenProps<PostStackProps, "Posts">


export default function Posts({ navigation } : props) {
  const { loading, error } = useSelector((state : RootState) => state.post);
  const allPosts = useSelector(PostSelector.selectAll);
  const dispatch = useDispatch<AppDispatch>();
  const { username } = useSelector((state : RootState) => state.auth);


  useEffect(() => {
     dispatch(fetchposts())
  }, [dispatch]);

  if (loading){} <ActivityIndicator size="large" style={{ flex : 1 }} />
  if (error) return <Text>{error}</Text>;


  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>📝 Posts</Text>
       <Pressable style= {globalStyles.button} onPress={() => navigation.navigate("createPost")}>
             <Text style={globalStyles.title}>
                Create Post
             </Text>
       </Pressable>
      <Text style={globalStyles.title}>{ username} this are your posts </Text>
      <FlatList
        data={allPosts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={globalStyles.card} >
            <Text style={globalStyles.subtitle}>{item.title}</Text>
            <Text>{item.body}</Text>
             <Pressable style= {globalStyles.button} onPress={() => navigation.navigate("Post", { postId : item.id })}>
             <Text style={globalStyles.title}>
                Go to post
             </Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}
