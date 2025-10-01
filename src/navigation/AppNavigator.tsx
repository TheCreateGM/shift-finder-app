import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'react-native';

import ShiftsListScreen from '../screens/ShiftsListScreen';
import ShiftDetailsScreen from '../screens/ShiftDetailsScreen';
import { ShiftStore } from '../stores/ShiftStore';
import { Shift } from '../models/Shift';

export type RootStackParamList = {
  ShiftsList: undefined;
  ShiftDetails: { shift: Shift };
};

const Stack = createStackNavigator<RootStackParamList>();

interface AppNavigatorProps {
  shiftStore: ShiftStore;
}

const AppNavigator: React.FC<AppNavigatorProps> = ({ shiftStore }) => {
  return (
    <NavigationContainer>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <Stack.Navigator
        initialRouteName="ShiftsList"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#FFFFFF',
            elevation: 0,
            shadowOpacity: 0,
            borderBottomWidth: 1,
            borderBottomColor: '#E0E0E0',
          },
          headerTintColor: '#333',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 18,
          },
          headerBackTitleVisible: false,
        }}
      >
        <Stack.Screen
          name="ShiftsList"
          options={{
            title: 'Available Shifts',
            headerShown: false, // We have our own header in ShiftsListScreen
          }}
        >
          {(props) => <ShiftsListScreen {...props} shiftStore={shiftStore} />}
        </Stack.Screen>
        <Stack.Screen
          name="ShiftDetails"
          component={ShiftDetailsScreen}
          options={{
            title: 'Shift Details',
            headerShown: true,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
