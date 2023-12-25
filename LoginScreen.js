import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Image, Text } from 'react-native';

const dummyUsers = [
  { username: 'User1', password: 'Pass1', userType: 'passenger' },
  { username: 'User2', password: 'Pass2', userType: 'driver' },
  { username: 'User3', password: 'Pass3', userType: 'admin' },
  { username: 'Sadik', password: '12345', userType: 'passenger' },

  //Dummy user area
];

function getUser(username, password) {
  return fetch('http://tfts.yalin.app/session', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, password })
  }).then((response) => {
    if (response.ok) {
      return response.json();
    } else {
      throw new Error('Something went wrong');
    }
  })
}

const LoginScreen = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    getUser(username, password).then((loggedInUser) => {
      console.log(loggedInUser);
      if (loggedInUser) {
        onLogin(loggedInUser.userType);
      } else {
        alert('Invalid username or password');
      }
    })
    /* dummyUsers.find(
      (user) => user.username === username && user.password === password
    );

    if (loggedInUser) {
      onLogin(loggedInUser.userType);
    } else {
      alert('Invalid username or password');
    } */
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require('./assets/TftsLogo.png')}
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
        <View style={styles.loginButtonContainer}>
          <Button title="Login" onPress={handleLogin} color="#f0c54e" />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#333333',
  },
  header: {
    backgroundColor: '#f0c54e',
    alignItems: 'center',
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
    color: '#FFFFFF',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    width: '100%',
    marginBottom: 15,
    padding: 10,
    backgroundColor: '#FFFFFF',
  },
  loginButtonContainer: {
    width: '100%',
    justifyContent: 'space-evenly',
    flex: 1,
  },
});

export default LoginScreen;
