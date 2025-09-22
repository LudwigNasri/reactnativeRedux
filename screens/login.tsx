import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Pressable } from "react-native";
import { globalStyles } from "../style/globalcss";
import { RootStackParams } from "../types/navigation";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { users } from "../dummy/dummy";
import { Alert } from "react-native";
import { useDispatch } from "react-redux";
import { login } from "../redux/slice";


type props = NativeStackScreenProps<RootStackParams, "Login">

export default function Login({navigation} : props){

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const Dispatch = useDispatch();

  const handleLogin = () => {
   
     const currentUser = users.find(
      (user) => user.username === username && user.password === password
    );
    
    if(!currentUser) {
      Alert.alert("Invalid username or password");
      return;
    } 

    Dispatch(login({ username : currentUser.username , email : currentUser.email }));
   
  }

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Login</Text>

      <TextInput
        placeholder="Username"
        style={globalStyles.input}
        value={username}
        onChangeText={setUsername}
      />
      <TextInput
        placeholder="Password"
        style={globalStyles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
       style={globalStyles.button}
       onPress= {handleLogin}
       >
        <Text style={globalStyles.buttonText}>Login</Text>
      </TouchableOpacity>

     <Pressable style={{ marginTop: 15, textAlign: "center" }} onPress={() => navigation.navigate("Register")}>
     <Text style={{ marginTop: 15, textAlign: "center" }}>
        Don’t have an account? Register
      </Text>
     </Pressable>
     
    </View>
  );
}
