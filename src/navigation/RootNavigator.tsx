import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import {
  createNativeStackNavigator,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import DetailsScreen from '../screens/DetailsScreen';
import { RootStackParamList } from './types';
import PatientListScreen from '../screens/PatientListScreen';
import AddPatientScreen from '../screens/AddPatientScreen';

// Tworzenie Stack Navigator
const Stack = createNativeStackNavigator<RootStackParamList>();

function RootNavigator(): React.JSX.Element {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#007AFF' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        {/* Screen Home */}
        <Stack.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ title: 'Strona Główna' }}
        />

        {/* Screen Details */}
        <Stack.Screen 
          name="Details" 
          component={DetailsScreen}
          options={{ title: 'Szczegóły' }}
        />

        {/* Screen Patients List */}
        <Stack.Screen 
          name="PatientList" 
          component={PatientListScreen}
          options={{ title: 'Patients' }}
        />

        {/* Screen Patients List */}
        <Stack.Screen 
          name="AddPatient" 
          component={AddPatientScreen}
          options={{ title: 'New Patient Card' }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default RootNavigator;