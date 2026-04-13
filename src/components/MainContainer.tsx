import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { BottomNavigation, Appbar, useTheme } from "react-native-paper";
import HomeScreen from "../screens/HomeScreen";
import PatientListScreen from "../screens/PatientListScreen";
import AddPatientScreen from "../screens/AddPatientScreen";

const renderScene = BottomNavigation.SceneMap({
  home: HomeScreen as any,
  patients: PatientListScreen as any,
  add: AddPatientScreen as any,
});

const MainContainer = () => {
    const theme = useTheme();
    const [index, setIndex] = useState(0);
    
    const [routes] = useState([
        { key: 'home', title: 'Home', focusedIcon: 'home', unfocusedIcon: 'home-outline' },
        { key: 'patients', title: 'Patients', focusedIcon: 'account-group', unfocusedIcon: 'account-group-outline'},
        { key: 'add', title: 'Add', focusedIcon: 'plus-circle', unfocusedIcon: 'plus-circle-outline' },
    ]);

  return (
    <View style={{ flex: 1 }}>
      {/* header  */}
      <Appbar.Header style={{ backgroundColor: theme.colors.primary }}>
        <Appbar.Action 
          icon="calendar-plus" 
          color={theme.colors.onPrimary} 
          onPress={() => {}} 
        />
        
        <Appbar.Content 
          title="RehabiliTrack" 
          titleStyle={{ 
            color: theme.colors.onPrimary, 
            fontWeight: 'bold',
            fontSize: 22
          }} 
        />
        
      </Appbar.Header>

      {/* bottom navbar */}
      <BottomNavigation
        navigationState={{ index, routes }}
        onIndexChange={setIndex}
        renderScene={renderScene}
        barStyle={{ backgroundColor: '#fff' }}
        activeColor={theme.colors.primary}
      />
    </View>
  );
};

export default MainContainer;