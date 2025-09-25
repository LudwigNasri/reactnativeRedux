import React from "react";
import { View, Text, Pressable } from "react-native";
import { globalStyles } from "../style/globalcss";
import { TabStackProps } from "../types/navigation";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

type props = NativeStackScreenProps<TabStackProps, "Home">
 

export default function Home({navigation} : props) {
  return (
    <View style={globalStyles.center}>
      <Text style={globalStyles.title}>🏠 Home</Text>
      <Text style={globalStyles.subtitle}>
        Welcome back! Explore your posts and profile.
      </Text>

       <Pressable style= {globalStyles.button} 
          onPress={() => navigation.navigate("Posts")}>
            <Text style={globalStyles.title}>
               Go to Post...
             </Text>
            </Pressable>

    </View>
  );
}
