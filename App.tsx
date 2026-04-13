import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PaperProvider, MD3LightTheme as DefaultTheme } from 'react-native-paper'; 
import MainContainer from './src/components/MainContainer'; 


const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors, 
    //SŁOWNIK KOLORÓW
    primary: '#104112',
    onPrimary: '#FFFFFF',    
    secondary: '#8eb67f', 
    background: '#FDFBF7',
    surface: '#FFF9F0',
    error: '#B00020',
  },
};
const Stack = createNativeStackNavigator();

const App = () => {
  return (
    // PaperProvider musi otaczać wszystko, żeby aplikacja widziała kolory i style z Paper
    <PaperProvider theme={theme}>
      <NavigationContainer>
        {/* Włączamy headerShown: false, żeby nie mieć brzydkiego paska na samej górze */}
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          
          {/* To jest teraz serce Twojej aplikacji */}
          <Stack.Screen name="Main" component={MainContainer} />
          
          {/* W przyszłości dodasz tutaj np. <Stack.Screen name="Details" component={DetailsScreen} /> */}

        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
};

export default App;