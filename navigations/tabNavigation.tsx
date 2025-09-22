import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import home from "../screens/home"
import profile from "../screens/profile"
import { HomeStackProps } from '../types/navigation'
import { useSelector } from 'react-redux'
import { RootState } from '../redux/store'

const Tab = createBottomTabNavigator<HomeStackProps>()

const TabNavigation = () => {
  
     const {username} = useSelector((state : RootState) => state.auth); 
    
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "blue",
        tabBarStyle: { borderTopLeftRadius: 20, borderTopRightRadius: 20 }
      }}
    >
      <Tab.Screen name="Home" component={home} initialParams={{ username }}/>
      <Tab.Screen name="Profile" component={profile} initialParams={{username}}/>
    </Tab.Navigator>
  )
}

export default TabNavigation

