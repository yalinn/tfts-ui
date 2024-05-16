import { useAuth } from "@/contexts/AuthContext";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { View, TextInput, Button, StyleSheet, Image, Text } from "react-native";
import { useNavigation } from "@react-navigation/native";

const RegisterScreen = () => {
  const navigation = useNavigation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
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
    if (password !== confirmPassword, (err) => {
      console.log({ err });
      alert("Somehow palpatine returned");
    }) {
      alert("Passwords do not match");
      return;
    }

    register({ username, password }, (err) => {
      console.log({ err });
      alert("Could not register");
      router.replace("/register");
    });
  };

  return (
    <View style={styles.container}>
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
        <View style={styles.registerButtonContainer}>
          <Button title="Register" onPress={handleRegister} color="#f0c54e" />
        </View>
        <Button
          title="Go Back"
          onPress={() => {
            if (navigation.canGoBack()) {
              navigation.goBack();
            } else {
              navigation.navigate("login");
            }
          }}
          color="#f0c54e"
        />
      </View>
    </View>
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
  },
  logo: {
    width: 250,
    height: 50,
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
    borderRadius: 5,
    width: "100%",
    marginBottom: 15,
    padding: 10,
    backgroundColor: "#FFFFFF",
  },
  registerButtonContainer: {
    width: "100%",
    flexGrow: 1,
    marginTop: 100,
  },
});

export default RegisterScreen;
