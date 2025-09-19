import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import RootNavigation from "./navigations/RootNavigation";
import { Provider } from "react-redux";
import { store } from "./redux/store";

const App = () => (
<Provider store={store}>
  <NavigationContainer>
    <RootNavigation />
  </NavigationContainer>Q
</Provider>
);

export default App;
