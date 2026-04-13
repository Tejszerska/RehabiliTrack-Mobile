export type RootStackParamList = {
  Home: undefined;
  PatientList: undefined;
  AddPatient: undefined;
  Details: { 
    itemId: number; 
    itemName: string;
  };
  Profile: { 
    userId: number;
  };
};