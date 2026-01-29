import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, TextInput } from "react-native";
import React, {useState} from "react";



export default function App() {
  const [age, setAge] = useState<string>("")

  const isValid: boolean = age.length > 0 && !isNaN(Number(age))
  const ageAsNum: number = isValid ? Number(age) : 0

  const lowerLimit: number = isValid ? (220 - ageAsNum) * 0.65 : 0;
  const upperLimit: number = isValid ? (220 - ageAsNum) * 0.85 : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Heart Rate Limits Calculator</Text>
      <Text style={styles.text}>Enter your age:</Text>
      <TextInput 
      style={styles.input} 
      keyboardType="number-pad"
      onChangeText={setAge} 
      />
      <Text style={styles.text}>Lower limit: {lowerLimit.toFixed(2)} bpm</Text>
      <Text style={styles.text}>Upper limit: {upperLimit.toFixed(2)} bpm</Text>


      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 20,
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
  },
  input: {
    padding: 10,
    borderWidth: 1,
    width: 50,
  },
  text: {
    fontSize: 17,
    marginTop: 10,
    marginBottom: 5,
  },
});
