// More will be implemented
import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

const UserHomeScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
      <Image
          source={require('@/assets/tftslogo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex',
    backgroundColor: '#333333',
  },
  header: {
    backgroundColor: '#f0c54e',
    alignItems: 'center',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    paddingVertical: 10,
  },
  logo: {
    width: 250,
    height: 50,
  },
});

export default UserHomeScreen;
