import React from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { TextInput, Button, useTheme, Text } from 'react-native-paper';

const AddPatientScreen = () => {
  const theme = useTheme();

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.form}>
        <Text variant="headlineSmall" style={[styles.title, { color: theme.colors.primary }]}>
          New Patient
        </Text>

        <TextInput 
          mode="outlined"
          label="First Name"
          placeholder="e.g. John" 
          style={styles.input}
        />

        <TextInput 
          mode="outlined"
          label="Last Name"
          placeholder="e.g. Smith" 
          style={styles.input}
        />

        <TextInput 
          mode="outlined"
          label="PESEL"
          placeholder="11 digits" 
          keyboardType="numeric" 
          maxLength={11} 
          style={styles.input}
        />

        <TextInput 
          mode="outlined"
          label="Phone Number (Optional)"
          placeholder="+48 ..." 
          keyboardType="phone-pad" 
          style={styles.input}
        />

        <TextInput 
          mode="outlined"
          label="Internal Notes"
          placeholder="Medical history, allergies, etc." 
          multiline 
          numberOfLines={4} 
          style={styles.input}
        />

        <View style={styles.buttonRow}>
          <Button 
            mode="outlined" 
            style={styles.button}
            onPress={() => Alert.alert('System', 'Changes discarded')}
          >
            Cancel
          </Button>

          <Button 
            mode="contained" 
            style={styles.button}
            onPress={() => Alert.alert('System', 'Data saved (Mock)')}
          >
            Save Patient
          </Button>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 20,
  },
  form: {
    padding: 20,
  },
  input: {
    marginBottom: 15,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingBottom: 40,
  },
  button: {
    flex: 0.48,
    paddingVertical: 5,
  },
});

export default AddPatientScreen;