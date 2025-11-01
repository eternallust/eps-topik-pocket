import { PrimaryButton, SecondaryButton, Text } from "@atoms";
import React from "react";
import { Text as RNText, ScrollView, StyleSheet, View } from "react-native";

// Icon placeholder components
const GoogleIcon = ({ color = "#FFF" }: { color?: string }) => (
  <RNText style={{ color, fontSize: 18, fontWeight: "bold" }}>G</RNText>
);

const AppleIcon = ({ color = "#FFF" }: { color?: string }) => (
  <RNText style={{ color, fontSize: 18, fontWeight: "bold" }}></RNText>
);

export default function ButtonShowcase() {
  return (
    <ScrollView style={styles.container}>
      {/* Primary Button - Light Mode Section */}
      <View style={styles.section}>
        <Text style={styles.title}>Primary Button - Light Mode</Text>
        
        <View style={styles.buttonContainer}>
          <PrimaryButton
            title="Button"
            onPress={() => console.log("Button pressed")}
          />
        </View>

        <View style={styles.buttonContainer}>
          <PrimaryButton
            title="Button"
            disabled
            colorScheme="light"
          />
        </View>
      </View>

      {/* Primary Button - Dark Mode Section */}
      <View style={[styles.section, styles.darkSection]}>
        <Text style={[styles.title, styles.whiteText]}>Primary Button - Dark Mode</Text>
        
        <View style={styles.buttonContainer}>
          <PrimaryButton
            title="Button"
            onPress={() => console.log("Button pressed")}
          />
        </View>

        <View style={styles.buttonContainer}>
          <PrimaryButton
            title="Button"
            disabled
            colorScheme="dark"
          />
        </View>
      </View>

      {/* Secondary Button - Light Mode Section */}
      <View style={styles.section}>
        <Text style={styles.title}>Secondary Button - Light Mode</Text>
        
        <View style={styles.buttonContainer}>
          <SecondaryButton
            title="Sign up with Google"
            onPress={() => console.log("Google button pressed")}
            colorScheme="light"
            leftIcon={<GoogleIcon color="#007AFF" />}
          />
        </View>

        <View style={styles.buttonContainer}>
          <SecondaryButton
            title="Sign up with Google"
            disabled
            colorScheme="light"
            leftIcon={<GoogleIcon color="#D7D7D7" />}
          />
        </View>
      </View>

      {/* Secondary Button - Dark Mode Section */}
      <View style={[styles.section, styles.darkSection]}>
        <Text style={[styles.title, styles.whiteText]}>Secondary Button - Dark Mode</Text>
        
        <View style={styles.buttonContainer}>
          <SecondaryButton
            title="Log in with Apple"
            onPress={() => console.log("Apple button pressed")}
            colorScheme="dark"
            leftIcon={<AppleIcon color="#007AFF" />}
          />
        </View>

        <View style={styles.buttonContainer}>
          <SecondaryButton
            title="Log in with Apple"
            disabled
            colorScheme="dark"
            leftIcon={<AppleIcon color="#4C4C4C" />}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  section: {
    padding: 24,
    marginBottom: 20,
  },
  darkSection: {
    backgroundColor: "#1A1A1A",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#000",
  },
  whiteText: {
    color: "#FFF",
  },
  buttonContainer: {
    marginBottom: 16,
  },
});

