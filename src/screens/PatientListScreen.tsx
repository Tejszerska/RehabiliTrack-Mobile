import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import { Patient } from '../types/models';

const MOCK_PATIENTS: Patient[] = [
  { id: '1', firstName: 'Jan', lastName: 'Kowalski', pesel: '85010112345', phoneNumber: '500 600 700', createdAt: '', updatedAt: '', isActive: true },
  { id: '2', firstName: 'Anna', lastName: 'Nowak', pesel: '92020254321', createdAt: '', updatedAt: '', isActive: true },
  { id: '3', firstName: 'Marek', lastName: 'Zieliński', pesel: '70101099887', phoneNumber: '111 222 333', createdAt: '', updatedAt: '', isActive: true },
];

const PatientListScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [displayPatients, setDisplayPatients] = useState<Patient[]>(MOCK_PATIENTS);

  // Funkcja wyzwalana przyciskiem "Search"
  const handleSearch = () => {
    const filtered = MOCK_PATIENTS.filter(p => 
      p.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.firstName.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setDisplayPatients(filtered);
  };

  // Funkcja wyzwalana przyciskiem "Clear"
  const handleClear = () => {
    setSearchQuery('');
    setDisplayPatients(MOCK_PATIENTS);
  };

  const renderPatientItem = ({ item }: { item: Patient }) => (
    <TouchableOpacity style={styles.card} activeOpacity={0.7}>
      <View>
        <Text style={styles.name}>{item.firstName} {item.lastName}</Text>
        <Text style={styles.details}>PESEL: {item.pesel}</Text>
      </View>
      <Text style={styles.arrow}>→</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Patients</Text>
      
      <View style={styles.searchSection}>
        <TextInput
          style={styles.searchInput}
          placeholder="Enter name or surname..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#999"
        />
        
        <View style={styles.buttonRow}>
          <TouchableOpacity style={[styles.button, styles.searchButton]} onPress={handleSearch}>
            <Text style={styles.buttonText}>Search</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.button, styles.clearButton]} onPress={handleClear}>
            <Text style={[styles.buttonText, { color: '#666' }]}>Clear</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={displayPatients}
        renderItem={renderPatientItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={<Text style={styles.emptyText}>No patients found.</Text>}
      />

      <TouchableOpacity 
        style={styles.fab}
        onPress={() => Alert.alert('System', 'Add Patient Screen - Coming in Lab 2!')}
      >
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#1A1C1E', marginVertical: 10, paddingHorizontal: 20 },
  searchSection: { paddingHorizontal: 20, marginBottom: 15 },
  searchInput: {
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    fontSize: 16,
    color: '#333',
    marginBottom: 10,
  },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between' },
  button: {
    flex: 0.48, // Przyciski zajmują prawie połowę szerokości każdy
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchButton: { backgroundColor: '#007AFF' },
  clearButton: { backgroundColor: '#E0E0E0' },
  buttonText: { color: '#FFF', fontWeight: '600', fontSize: 15 },
  listContent: { paddingHorizontal: 20, paddingBottom: 100 },
  card: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
  },
  name: { fontSize: 18, fontWeight: '600', color: '#333' },
  details: { fontSize: 14, color: '#666', marginTop: 4 },
  arrow: { fontSize: 20, color: '#007AFF' },
  emptyText: { textAlign: 'center', marginTop: 50, color: '#999', fontSize: 16 },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 30,
    backgroundColor: '#007AFF',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  fabIcon: { color: '#FFF', fontSize: 30, fontWeight: 'bold' }
});

export default PatientListScreen;