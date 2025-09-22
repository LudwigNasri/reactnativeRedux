import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { globalStyles } from "../style/globalcss";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { logout } from "../redux/slice";

export default function Profile() {

   const { username , email } = useSelector((state : RootState) => state.auth)
   const Dispatch = useDispatch() 

  const HandleLogout = () => {
      Dispatch(logout())
  }

   return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>👤 Profile</Text>
      <View style={globalStyles.card}>
        <Text style={globalStyles.subtitle}>Username:</Text>
        <Text>{ username }</Text>
      </View>
      <View style={globalStyles.card}>
        <Text style={globalStyles.subtitle}>Email:</Text>
        <Text>{ email }</Text>
      </View>

      <TouchableOpacity style={[globalStyles.button, { marginTop: 20 }]} onPress={HandleLogout}>
        <Text style={globalStyles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}
