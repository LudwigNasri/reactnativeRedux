import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import Expense from "./screens/Expense";
import Home from "./screens/Home";
import Profile from "./screens/Profile";
import { createStackNavigator } from "@react-navigation/stack";

type RootStack = {
  Home: undefined;
  Expense: undefined;
  Profile: undefined;
};

const Stack = createStackNavigator<RootStack>();

// Example of proper typing for navigation
export type HomescreenProps = {
  navigation: any;
};

const App = () => (
  <NavigationContainer>
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="Expense" component={Expense} />
      <Stack.Screen name="Profile" component={Profile} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default App;
