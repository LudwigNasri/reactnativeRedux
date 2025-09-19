import React from "react";
import { View, Text, Button } from "react-native";
import { useRoute } from "@react-navigation/native";

type HomeProps = {
  navigation: any;
};

export default function Home({ navigation } : HomeProps) {
  const route = useRoute();
  const { username } = route.params || { username: "Guest" };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>
        Welcome, {username} 👋
      </Text>
      <Button
        title="Go to Profile"
        onPress={() =>
          navigation.navigate("Profile", { username, age: 21 })
        }
      />
      <Button
        title="logOut"
        onPress={() => navigation.navigate("Login")}
      />
    </View>
  );
}
