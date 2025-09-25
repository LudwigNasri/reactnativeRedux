import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { globalStyles } from "../style/globalcss";
import { createPost } from "../redux/posts";
import { useDispatch } from "react-redux";




export default function CreatePost() {

  const dispatch = useDispatch();
     
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const handleSave = () => {
     dispatch(createPost({ title, body }));
     setTitle("");
     setBody("");
  }

  return (
    <View style={globalStyles.center}>
      <Text style={globalStyles.title}>➕ Create Post</Text>
      <Text style={globalStyles.subtitle}>Write something new</Text>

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

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Save Post</Text>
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
    backgroundColor: "blue",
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
