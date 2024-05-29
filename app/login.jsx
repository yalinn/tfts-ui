import { useAuth } from "@/contexts/AuthContext";
import React, { useEffect, useState } from "react";
import { View, TextInput, StyleSheet, Image, Text, Switch, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { router } from "expo-router";
import AsyncStorage from '@react-native-async-storage/async-storage';

const LoginScreen = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const { login, user } = useAuth();
  const navigation = useNavigation();

  useEffect(() => {
    const loadCredentials = async () => {
      const storedUsername = await AsyncStorage.getItem('username');
      const storedPassword = await AsyncStorage.getItem('password');
      const storedRememberMe = await AsyncStorage.getItem('rememberMe') === 'true';

      if (storedRememberMe) {
        setUsername(storedUsername || "");
        setPassword(storedPassword || "");
        setRememberMe(storedRememberMe);
      }
    };

    loadCredentials();
  }, []);

  useEffect(() => {
    if (user && user.userType) {
      router.replace("/");
    }
  }, [user]);

  const handleLogin = async () => {
    if (rememberMe) {
      await AsyncStorage.setItem('username', username);
      await AsyncStorage.setItem('password', password);
      await AsyncStorage.setItem('rememberMe', 'true');
    } else {
      await AsyncStorage.removeItem('username');
      await AsyncStorage.removeItem('password');
      await AsyncStorage.setItem('rememberMe', 'false');
    }

    login({ username, password }, (err) => {
      console.log({ err });
      alert("Invalid username or password");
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
        <View style={styles.switchContainer}>
          <Switch
            value={rememberMe}
            onValueChange={(value) => setRememberMe(value)}
            style={styles.switch}
          />
          <Text style={styles.label}>Remember Me</Text>
        </View>
        <TouchableOpacity onPress={handleLogin} style={styles.loginButtonContainer}>
          <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>
        <View>
          <Text style={styles.orText}>Or</Text>
          <TouchableOpacity onPress={() => navigation.navigate("register")} style={styles.registerButtonContainer}>
            <Text style={styles.registerButtonText}>Register</Text>
          </TouchableOpacity>
        </View>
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
  loginButtonContainer: {
    backgroundColor: "#f0c54e",
    borderRadius: 10,
    padding: 15,
    alignItems: "center",
    marginVertical: 10,
  },
  loginButtonText: {
    color: "#333333",
    fontSize: 18,
    fontWeight: "bold",
  },
  orText: {
    color: "#FFFFFF",
    padding: 10,
    fontSize: 16,
    textAlign: "center",
  },
  registerButtonContainer: {
    backgroundColor: "#f0c54e",
    borderRadius: 10,
    padding: 15,
    alignItems: "center",
    marginVertical: 10,
  },
  registerButtonText: {
    color: "#333333",
    fontSize: 18,
    fontWeight: "bold",
  },
  switchContainer: {
    flexDirection: "row",
    marginBottom: 20,
    alignItems: "center",
  },
  switch: {
    marginRight: 8,
  },
});

export default LoginScreen;
