import React from "react";
import { View, Text, Button } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { HomeStackProps } from "../types/navigation";

type ProfileProps = NativeStackScreenProps<HomeStackProps, "Profile">

export default function Profile({ route } : ProfileProps) {

  const { username } = route.params || {};

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 22, marginBottom: 10 }}>
        Profile Screen
      </Text>
      <Text>This is the profile of: {username}</Text>
      <Button
        title="Update Params"
      />
    </View>
  );
}
