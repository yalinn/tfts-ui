import { useAuth } from "@/contexts/AuthContext";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { View, TextInput, StyleSheet, Image, Text, TouchableOpacity, KeyboardAvoidingView, Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";

const RegisterScreen = () => {
  const navigation = useNavigation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordsMatch, setPasswordsMatch] = useState(true);
  const { register, user } = useAuth();

  useEffect(() => {
    if ((user && user.userType) || (user && user.userType === "")) {
      switch (user.userType) {
        default:
          router.replace("/");
          break;
      }
    }
  }, [user]);

  const handleRegister = () => {
    if (password !== confirmPassword) {
      setPasswordsMatch(false);
      return;
    }
    setPasswordsMatch(true);
    register({ username, password }, (err) => {
      console.log({ err });
      alert("Could not register");
      router.replace("/register");
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.header}>
        <Image
          source={require("@/assets/tftslogo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
      <View style={styles.form}>
        <Text style={styles.label}>Username</Text>
        <TextInput
          style={styles.input}
          placeholder=""
          value={username}
          onChangeText={(text) => setUsername(text)}
        />
        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder=""
          value={password}
          onChangeText={(text) => setPassword(text)}
          secureTextEntry
        />
        <Text style={styles.label}>Confirm Password</Text>
        <TextInput
          style={styles.input}
          placeholder=""
          value={confirmPassword}
          onChangeText={(text) => setConfirmPassword(text)}
          secureTextEntry
        />
        {!passwordsMatch && (
          <Text style={styles.warningText}>Passwords do not match</Text>
        )}
        <TouchableOpacity onPress={handleRegister} style={styles.registerButtonContainer}>
          <Text style={styles.registerButtonText}>Register</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity
        onPress={() => {
          if (navigation.canGoBack()) {
            navigation.goBack();
          } else {
            navigation.navigate("login");
          }
        }}
        style={styles.goBackButtonContainer}
      >
        <Text style={styles.goBackButtonText}>Go Back</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#333333",
  },
  header: {
    backgroundColor: "#f0c54e",
    alignItems: "center",
    paddingVertical: 1,
    padding: 10,
    height: 55,

  },
  logo: {
    width: 250,
    height: 55,
  },
  form: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  label: {
    color: "#FFFFFF",
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    width: "100%",
    marginBottom: 15,
    padding: 10,
    backgroundColor: "#FFFFFF",
  },
  warningText: {
    color: "red",
    marginBottom: 10,
  },
  registerButtonContainer: {
    backgroundColor: "#f0c54e",
    borderRadius: 10,
    padding: 15,
    alignItems: "center",
    marginVertical: 20,
    marginTop: 50,
  },
  registerButtonText: {
    color: "#333333",
    fontSize: 18,
    fontWeight: "bold",
  },
  goBackButtonContainer: {
    backgroundColor: "#f0c54e",
    borderRadius: 10,
    padding: 15,
    alignItems: "center",
    marginVertical: 10,
    position: "absolute",
    bottom: 0,
    left: "5%",
    width: "90%",
  },
  goBackButtonText: {
    color: "#333333",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default RegisterScreen;
