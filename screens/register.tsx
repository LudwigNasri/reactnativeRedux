import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Pressable } from "react-native";
import { globalStyles } from "../style/globalcss";
import { RootStackParams } from "../types/navigation";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { users } from "../dummy/dummy";

type props = NativeStackScreenProps<RootStackParams, "Register">

export default function Register({navigation} : props){

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setemail] = useState("");
  const [fullname, setfullname] = useState("");

   
  const HandleRegister = () => {

    const lastItem = users[users.length - 1]

    const NewId = lastItem ? lastItem.id + 1 : 1

     users.push({ id : NewId , username : username, password : password ,fullName : fullname , email : email  })
  
     navigation.navigate("Login")
     
    }


  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Register</Text>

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
        <TextInput
        placeholder="fullName"
        style={globalStyles.input}
        value={fullname}
        onChangeText={setfullname}
      />
        <TextInput
        placeholder="Password"
        style={globalStyles.input}
        value={email}
        onChangeText={setemail}
      />

      <TouchableOpacity style={globalStyles.button} onPress={HandleRegister}>
        <Text style={globalStyles.buttonText}>Register</Text>
      </TouchableOpacity>
    
     <Pressable style={{ marginTop: 15, textAlign: "center" }} onPress={() => navigation.navigate("Login")}>
     <Text style={{ marginTop: 15, textAlign: "center" }}>
        Already have an account? Login
      </Text>
     </Pressable>
     
    </View>
  );
}
