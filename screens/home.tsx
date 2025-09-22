import React from "react";
import { View, Text } from "react-native";
import { globalStyles } from "../style/globalcss";

export default function Home() {
  return (
    <View style={globalStyles.center}>
      <Text style={globalStyles.title}>🏠 Home</Text>
      <Text style={globalStyles.subtitle}>
        Welcome back! Explore your posts and profile.
      </Text>
    </View>
  );
}
