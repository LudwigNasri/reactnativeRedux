import React from "react";
import { View, Text, StyleSheet, Button, ScrollView } from "react-native";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { PostStackProps } from "../types/navigation";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { PostSelector } from "../redux/posts";

type PostProps = NativeStackScreenProps<PostStackProps, "Post">;

export default function Post({ navigation , route }: PostProps) {
  const allposts = useSelector(PostSelector.selectAll);
  const { username } = useSelector((state : RootState) => state.auth);

  const postId = route.params?.postId;
  const post = allposts.find((post) => post.id === postId);

 

  if (!post) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>No post found!</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.author}>Posted by: {username}</Text>
      <Text style={styles.body}>{post.body}</Text>

      <View style={styles.buttonContainer}>
        <Button title="Edit Post" onPress={() => navigation.navigate("editPost", { postId })} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#f9f9f9",
    flexGrow: 1,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  message: {
    fontSize: 18,
    color: "#888",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 8,
    color: "#222",
  },
  author: {
    fontSize: 14,
    fontStyle: "italic",
    color: "#555",
    marginBottom: 16,
  },
  body: {
    fontSize: 18,
    color: "#333",
    lineHeight: 24,
    marginBottom: 24,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
