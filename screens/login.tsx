import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";
import { RootStackParams } from "../types/navigation";
import { users } from "../dummy/dummy";

type props = NativeStackScreenProps<RootStackParams, "Login">

export default function Login({ navigation } : props) {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const HandleLogin = () => {

    if (!username.trim()) {
       Alert.alert("Please enter a username")
      return;
    }

    const user = users.find((user) => user.username === username && user.password === password)

    if (!user) {
      Alert.alert("Check your username or password")
      return;
    }

    navigation.navigate("tabNavigation", { username });

  };

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text style={{ fontSize: 22, marginBottom: 10 }}>Login</Text>
      <TextInput
        placeholder="Enter username"
        value={username}
        onChangeText={setUsername}
        style={{
          borderWidth: 1,
          padding: 10,
          marginBottom: 20,
          borderRadius: 5,
        }}
      />

<TextInput
        placeholder="Enter username"
        value={password}
        onChangeText={setPassword}
        style={{
          borderWidth: 1,
          padding: 10,
          marginBottom: 20,
          borderRadius: 5,
        }}
      />
      <Button
        title="Login"
        onPress={HandleLogin}
      />
      <Text style={{ marginTop: 20 }}>Don’t have an account?</Text>
      <Button title="Go to Register" onPress={() => navigation.navigate("Register")} />
    </View>
  )
}
