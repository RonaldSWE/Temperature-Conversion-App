import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Image, TextInput, Text, View, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import Checkbox from "expo-checkbox";

import Button from "./Components/Button";

const App: React.FC = () => {
  const [inputValue, setInputValue] = useState(""); 
  const [selectedConversion, setSelectedConversion] = useState<string | null>(null);
  const [result, setResult] = useState<string>("");

  function handleConvert(): void {
    const num = parseFloat(inputValue);

    if (isNaN(num)) {
      setResult("Please enter a valid number");
      return;
    }

    if (!selectedConversion) {
      setResult("Please select a conversion type");
      return;
    }

    let convertedValue: string | number = 0;

    switch (selectedConversion) {
      case "cToF":
        convertedValue = `${(num * 9) / 5 + 32}°F`;
        break;

      case "fToC":
        convertedValue = `${((num - 32) * 5) / 9}°C`;
        break;

      case "cToK":
        convertedValue = `${num + 273.15}K`;
        break;

      case "kToC":
        convertedValue = `${num - 273.15}°C`;
        break;

      case "fToK":
        convertedValue = `${((num - 32) * 5) / 9 + 273.15}K`;
        break;

      case "kToF":
        convertedValue = `${((num - 273.15) * 9) / 5 + 32}°F`;
        break;

      default:
        setResult("Invalid conversion type");
        return;
    }

    setResult(convertedValue.toString());
  };

  return (
    <SafeAreaView style={styles.container}>
      <Image
        source={require("./assets/Temperature conversion logo design.png")}
        style={styles.img}
      />

      <LinearGradient
        colors={["#007bff", "#ff0000"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradientBorder}
      >
        <TextInput
          style={styles.input}
          placeholder="Enter number to convert...."
          keyboardType="numeric"
          value={inputValue}
          onChangeText={setInputValue}
        />
        <Button
          title={"Convert"}
          onPress={handleConvert}
        />
      </LinearGradient>

      <ScrollView>
        <View style={styles.converterContainer}>
          <Checkbox
            style={styles.checkbox}
            value={selectedConversion === "cToF"}
            onValueChange={() => setSelectedConversion("cToF")}
            color={selectedConversion === "cToF" ? "#1e00ff" : undefined}
          />
          <Text style={styles.converterText}>Celsius ➡ Fahrenheit</Text>
        </View>

        <View style={styles.converterContainer}>
          <Checkbox
            style={styles.checkbox}
            value={selectedConversion === "fToC"}
            onValueChange={() => setSelectedConversion("fToC")}
            color={selectedConversion === "fToC" ? "#1e00ff" : undefined}
          />
          <Text style={styles.converterText}>Fahrenheit ➡ Celsius</Text>
        </View>

        <View style={styles.converterContainer}>
          <Checkbox
            style={styles.checkbox}
            value={selectedConversion === "cToK"}
            onValueChange={() => setSelectedConversion("cToK")}
            color={selectedConversion === "cToK" ? "#1e00ff" : undefined}
          />
          <Text style={styles.converterText}>Celsius ➡ Kelvin</Text>
        </View>

        <View style={styles.converterContainer}>
          <Checkbox
            style={styles.checkbox}
            value={selectedConversion === "kToC"}
            onValueChange={() => setSelectedConversion("kToC")}
            color={selectedConversion === "kToC" ? "#1e00ff" : undefined}
          />
          <Text style={styles.converterText}>Kelvin ➡ Celsius</Text>
        </View>

        <View style={styles.converterContainer}>
          <Checkbox
            style={styles.checkbox}
            value={selectedConversion === "fToK"}
            onValueChange={() => setSelectedConversion("fToK")}
            color={selectedConversion === "fToK" ? "#1e00ff" : undefined}
          />
          <Text style={styles.converterText}>Fahrenheit ➡ Kelvin</Text>
        </View>

        <View style={styles.converterContainer}>
          <Checkbox
            style={styles.checkbox}
            value={selectedConversion === "kToF"}
            onValueChange={() => setSelectedConversion("kToF")}
            color={selectedConversion === "kToF" ? "#1e00ff" : undefined}
          />
          <Text style={styles.converterText}>Kelvin ➡ Fahrenheit</Text>
        </View>


        <View style={styles.showResult}>
          <Text style={styles.resultText}>Result: {result}</Text>
        </View>


      </ScrollView>

      <StatusBar style="auto" />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  img: {
    width: 200,
    height: 200,
    alignSelf: "center",
    marginTop: 20,
  },
  input: {
    borderRadius: 5,
    padding: 10,
    margin: 2,
    backgroundColor: "#fff",
  },
  gradientBorder: {
    borderRadius: 5,
    margin: 20,
  },
  checkbox: {
    margin: 20,
  },
  converterContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  converterText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  showResult: {
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 5,
    padding: 10,
    margin: 20,
    alignItems: "center",
  },
  resultText: {
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default App;