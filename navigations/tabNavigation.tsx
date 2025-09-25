import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import profile from "../screens/profile"
import { useSelector } from 'react-redux'
import { RootState } from '../redux/store'
import { TabStackProps } from '../types/navigation'
import Home from '../screens/home'
import PostsStack from './PostNavigation'

const Tab = createBottomTabNavigator<TabStackProps>()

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
      <Tab.Screen name="Home" component={Home} initialParams={{username}}/>
      <Tab.Screen name="Profile" component={profile} initialParams={{username}}/>
      <Tab.Screen name="Posts" component={PostsStack} />
    </Tab.Navigator>
  )
}

export default TabNavigation

