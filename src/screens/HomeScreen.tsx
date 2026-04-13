import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { Button } from 'react-native-paper';
type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const goToPatients = (): void => {
    navigation.navigate('PatientList'); 
  };
  const goToAddPatient = (): void => {
    navigation.navigate('AddPatient'); 
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ekran Główny</Text>
      <Text style={styles.subtitle}>Witaj w aplikacji!</Text>

      <Button 
        mode="contained" 
        icon="account-group" 
        onPress={goToPatients}
        style={styles.paperButton}
      >Patient List
      </Button>

      <Button 
        mode="contained" 
        icon="plus" 
        onPress={goToAddPatient}
        style={styles.paperButton}
      >New Patient
      </Button>
      </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  paperButton: {
  marginVertical: 10,
  borderRadius: 8,
}
});

export default HomeScreen;