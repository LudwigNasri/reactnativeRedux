import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParams } from "../types/navigation";
import { users, User } from "../dummy/dummy";

type LoginProps = NativeStackScreenProps<RootStackParams, "Register">

export default function Register({ navigation } : LoginProps) {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");

  const HandleRegister = () => {

    if (!username.trim()) {
      Alert.alert("Please enter a username");
      return;
    }

    const user = users.find((user) => user.username === username);

    if (user) {
      Alert.alert("Username already exists");
      return;
    }

    const newUser: User = {
      id: users.length + 1,
      username,
      password: "1234",
      fullName: "",
      email: "",
    };

    users.push(newUser);

    navigation.navigate("Login");

  };

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text style={{ fontSize: 22, marginBottom: 10 }}>Register</Text>
      <TextInput
        placeholder="Choose a username"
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
        placeholder="Enter your Password"
        value={password}
        onChangeText={setPassword}
        style={{
          borderWidth: 1,
          padding: 10,
          marginBottom: 20,
          borderRadius: 5,
        }}
      />
       <TextInput
        placeholder="Enter your Full Name"
        value={fullName}
        onChangeText={setFullName}
        style={{
          borderWidth: 1,
          padding: 10,
          marginBottom: 20,
          borderRadius: 5,
        }}
      />

<TextInput
        placeholder="Enter your Email"
        value={email}
        onChangeText={setEmail}
        style={{
          borderWidth: 1,
          padding: 10,
          marginBottom: 20,
          borderRadius: 5,
        }}
      />
      <Button
        title="Register"
        onPress={HandleRegister}
      />
      <Button title="Back to Login" onPress={() => navigation.goBack()} />
    </View>
  );
}
