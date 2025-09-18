import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'

type RootStack = {
  Login : undefined;
  Register : undefined;
}

type loginProps = {
  navigation: any;
}

const 

const login = ({navigation}:) => {
  return (
    <View>
      <Text>login</Text>
      <Pressable>
        <Text>Register</Text>
      </Pressable>
    </View>
  )
}

export default login

const styles = StyleSheet.create({})