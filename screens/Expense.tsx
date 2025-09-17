import { StyleSheet, Text, View, Pressable } from 'react-native'
import { createStackNavigator } from '@react-navigation/stack';
import React from 'react'

type RootStack = {
    Home : undefined,
    Expense: undefined,
    Profile:undefined,
  }

  const stack = createStackNavigator<RootStack>();

type HomescreenProps = {
  navigation: any,
}

const Expense = ({navigation}: HomescreenProps) => {
  return (
   <View style={styles.cardContainer}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Card Title</Text>
        <Text>This is an example of a card component.</Text>
        <Pressable style={styles.Button} onPress= {() => navigation.navigate('Profile')}>
          <Text>Button</Text>
        </Pressable>
      </View>
    </View>
  )
}
export default Expense

const styles = StyleSheet.create({
    // ScrollView styles
    scrollViewContainer: {
      padding: 20,
    },
    box: {
      height: 100,
      backgroundColor: '#87CEFA',
      marginVertical: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },
    boxText: {
      fontSize: 18,
      color: '#fff',
    },
  
    // Card styles
    cardContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    card: {
      width: '80%',
      padding: 20,
      backgroundColor: '#fff',
      elevation: 4,
      borderRadius: 8,
      shadowColor: '#000',
      shadowOpacity: 0.2,
      shadowRadius: 4,
    },
    cardTitle: {
      fontSize: 20,
      marginBottom: 10,
      fontWeight: 'bold',
    },
  
    // Flexbox styles
    flexContainer: {
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'space-around', // Distribute items evenly
      alignItems: 'center',
    },
    flexItem: {
      width: 100,
      height: 100,
      backgroundColor: '#FFA07A',
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
    },
    Button: {
      backgroundColor: '#4A90E2',       // Blue background
      paddingVertical: 12,
      paddingHorizontal: 24,
      borderRadius: 8,
      alignItems: 'center',
      shadowColor: '#000',              // iOS shadow
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,                     // Android shadow
      marginVertical: 10,
    }
  });