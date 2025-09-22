import { createNativeStackNavigator } from '@react-navigation/native-stack'
import React from 'react'
import login from '../screens/login'
import register from '../screens/register'
import TabNavigation from './tabNavigation'
import { RootStackParams } from '../types/navigation'
import { useSelector } from 'react-redux'
import { RootState } from "../redux/store"


const Stack = createNativeStackNavigator<RootStackParams>();

const RootNavigation = () => {

const { isLoggedIn } = useSelector((state: RootState) => state.auth);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false, gestureEnabled: true,}}>
      { isLoggedIn ? 
      (
        <Stack.Screen name="tabNavigation" component={TabNavigation} />
      ) : 
      (
        <>
          <Stack.Screen name="Login" component={login} />
          <Stack.Screen name="Register" component={register} />
        </>
      ) }
    </Stack.Navigator>
  )
}

export default RootNavigation
