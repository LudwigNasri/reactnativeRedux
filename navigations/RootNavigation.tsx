import { createNativeStackNavigator } from '@react-navigation/native-stack'
import React from 'react'
import login from '../screens/login'
import register from '../screens/register'
import tabNavigation from './tabNavigation'
import { RootStackParams } from '../types/navigation'


const Stack = createNativeStackNavigator<RootStackParams>();

const RootNavigation = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        gestureEnabled: true,
      }}
    >
      <Stack.Screen name="Login" component={login} />
      <Stack.Screen name="Register" component={register} />
      <Stack.Screen name="tabNavigation" component={tabNavigation} />
    </Stack.Navigator>
  )
}

export default RootNavigation

