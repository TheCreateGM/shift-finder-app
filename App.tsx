/**
 * Shift Finder App
 * React Native CLI application for finding part-time shifts based on geolocation
 *
 * @format
 */

import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import AppNavigator from './src/navigation/AppNavigator';
import { ShiftStore } from './src/stores/ShiftStore';

// Create the MobX store instance
const shiftStore = new ShiftStore();

function App(): React.JSX.Element {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AppNavigator shiftStore={shiftStore} />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export default App;
