import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

import HomeScreen from "../screens/HomeScreen";
import DetailsScreen from "../screens/DetailsScreen";

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: "Últimas Notícias" }}/>

        <Stack.Screen name="Details" component={DetailsScreen} options={{ title: "Notícia" }}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
