import { StyleSheet } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import home from "../screens/home"
import profile from "../screens/profile"
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { RootStackParams } from '../types/navigation'
import { HomeStackProps } from '../types/navigation'

type tabRoot = NativeStackScreenProps<RootStackParams, "tabNavigation">

const Tab = createBottomTabNavigator<HomeStackProps>()

const tabNavigation = ({ route } : tabRoot) => {

    const { username } = route.params;

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "blue",
        tabBarStyle: { borderTopLeftRadius: 20, borderTopRightRadius: 20 }
      }}
    >
      <Tab.Screen name="Home" component={home} initialParams={{username}}/>
      <Tab.Screen name="Profile" component={profile} initialParams={{username}}/>
    </Tab.Navigator>
  )
}

export default tabNavigation

const styles = StyleSheet.create({})