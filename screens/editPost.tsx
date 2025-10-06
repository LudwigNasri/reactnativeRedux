import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { globalStyles } from "../style/globalcss";
import { PostStackProps } from "../types/navigation";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootState } from "../redux/store";
import { useDispatch, useSelector } from "react-redux";
import { updatePost } from "../redux/posts";

type PostProps = NativeStackScreenProps<PostStackProps , "editPost">;


export default function EditPost({ navigation, route }: PostProps) {

  const dispatch = useDispatch();
  const { data } = useSelector((state : RootState) => state.post);  


  const postId = route.params?.postId;
  // eslint-disable-next-line @typescript-eslint/no-shadow
  const post = data.find((post) => post.id === postId);

  const [title, setTitle] = useState(post?.title || "");
  const [body, setBody] = useState(post?.title || "");

  const handleUpdate = () => {
    const updatedPost = {
      postId,
      title,
      body,
    };
    dispatch(updatePost(updatedPost));
    navigation.goBack();
  }

  if(!post){
    return (
      <View style={globalStyles.center}>
        <Text style={globalStyles.title}>No post found!</Text>
      </View>
    );
  }

  return (
    <View style={globalStyles.center}>
      <Text style={globalStyles.title}>✏️ Edit Post</Text>
      <Text style={globalStyles.subtitle}>Make your changes</Text>

      <TextInput
        style={styles.input}
        placeholder="Post title"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Write your post..."
        value={body}
        onChangeText={setBody}
        multiline
      />

      <TouchableOpacity style={styles.button}
       onPress={handleUpdate}
      >
        <Text style={styles.buttonText}>Update Post</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    width: "90%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginVertical: 10,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  button: {
    backgroundColor: "green",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
    marginTop: 15,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
  },
});
