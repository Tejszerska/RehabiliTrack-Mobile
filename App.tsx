import React from 'react';
import { StatusBar, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
// 1. Importujemy konkretnie ten ekran
import AddPatientScreen from './src/screens/AddPatientScreen'; 

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      {/* 2. SafeAreaView fizycznie "odpycha" formularz od notcha */}
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#F5F7FA" />
        <AddPatientScreen />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA', // Spójne tło z formularzem
  },
});

export default App;