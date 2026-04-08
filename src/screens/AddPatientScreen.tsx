import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';

const AddPatientScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>New Patient Card</Text>

      <View style={styles.form}>
        {/* Imię */}
        <Text style={styles.label}>First Name</Text>
        <TextInput style={styles.input} placeholder="e.g. Jan" />

        {/* Nazwisko */}
        <Text style={styles.label}>Last Name</Text>
        <TextInput style={styles.input} placeholder="e.g. Kowalski" />

        {/* PESEL */}
        <Text style={styles.label}>PESEL</Text>
        <TextInput 
          style={styles.input} 
          placeholder="11 digits" 
          keyboardType="numeric" 
          maxLength={11} 
        />

        {/* Numer telefonu */}
        <Text style={styles.label}>Phone Number (Optional)</Text>
        <TextInput 
          style={styles.input} 
          placeholder="+48 ..." 
          keyboardType="phone-pad" 
        />

        {/* Notatki */}
        <Text style={styles.label}>Internal Notes</Text>
        <TextInput 
          style={[styles.input, styles.textArea]} 
          placeholder="Medical history, allergies, etc." 
          multiline 
          numberOfLines={4} 
        />

        {/* Przyciski */}
        <View style={styles.buttonRow}>
          <TouchableOpacity 
            style={[styles.button, styles.cancelButton]} 
            onPress={() => Alert.alert('System', 'Changes discarded')}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.saveButton]} 
            onPress={() => Alert.alert('System', 'Data saved (Mock)')}
          >
            <Text style={styles.saveButtonText}>Save Patient</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1A1C1E',
    padding: 20,
    paddingBottom: 10,
  },
  form: {
    padding: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
    color: '#333',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top', 
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingBottom: 40,
  },
  button: {
    flex: 0.48,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveButton: {
    backgroundColor: '#007AFF',
  },
  cancelButton: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#D1D1D1',
  },
  saveButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  cancelButtonText: {
    color: '#666',
    fontWeight: '600',
    fontSize: 16,
  },
});

export default AddPatientScreen;