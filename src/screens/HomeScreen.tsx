import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const HomeScreen = () => {
  const navigation = useNavigation<NavigationProp>();

  // nie dodawać przycisków do ekranów należących do bottom nav !!!!
  const goToAddPatient = (): void => {
    navigation.navigate('AddPatient');
  };

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium">Dashboard</Text>
      
      <Button mode="contained" onPress={goToAddPatient} style={{ marginTop: 20 }}>
        Go to Add Patient
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FDFBF7',
  }
});

export default HomeScreen;