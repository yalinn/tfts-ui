import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import MapView, { PROVIDER_GOOGLE } from 'react-native-maps';
import { useAuth } from "@/context/AuthContext";

const UserPassengerHomeScreen = () => {
  const capacity = 40;
  const [isRegistered, setIsRegistered] = useState(false);
  const [userCount, setUserCount] = useState(0);
  const { logout } = useAuth();

  const [isPopUpVisible, setIsPopUpVisible] = useState(false);

  const openPopUp = () => {
    setIsPopUpVisible(true);
  };

  const closePopUp = () => {
    setIsPopUpVisible(false);
  };

  const toggleRegistration = () => {
    setIsRegistered((prevState) => !prevState);
    setUserCount((prevCount) => (isRegistered ? prevCount - 1 : prevCount + 1));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require('@/assets/TftsLogo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      <TouchableOpacity onPress={openPopUp} style={styles.popupTrigger}>
  <View style={styles.iconContainer}>
    <Image
      source={require('@/assets/UserIcon.png')}
      style={styles.userIcon}
      resizeMode="contain"
    />
  </View>
</TouchableOpacity>
      <Modal
        animationType="fade"
        transparent={true}
        visible={isPopUpVisible}
        onRequestClose={closePopUp}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <TouchableOpacity onPress={closePopUp}>
              <Text style={styles.closeText}>X</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { /*Settings Logic */ }}>
              <Text style={styles.optionText}>Settings</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={logout}>
              <Text style={styles.optionText}>Logout</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      </View>
      <View style={styles.infoTextContainer}>
        <Text style={[styles.infoText, { color: '#f0c54e' }]}>Your Car is Here</Text>
      </View>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        // Map Configs
      />
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#f0c54e', width: 300, marginBottom: 5 }]}
          onPress={toggleRegistration}
        >
          <Text style={[styles.buttonText, { fontSize: 20,  }]}>
            {isRegistered ? 'Unregister from Car' : 'Register to Car'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button]} onPress={logout}>
          <Text style={styles.buttonText}>Exit</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.infoContainer}>
        <Text style={[styles.infoText, { color: '#f0c54e' }]}> Capacity: {capacity}</Text>
        <Text style={[styles.infoText, { color: '#f0c54e' }]}>Left: {capacity - userCount} </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  popupTrigger: {
    position: 'absolute',
    top: 15,
    right: 20,
    zIndex: 999,
    backgroundColor: '#f0c54e',
    padding: 10,
    borderRadius: 5,
  },
  iconContainer: {
    marginBottom: 10, 
  },
  userIcon: {
    width: 50,
    height: 50,
  },
  centeredView: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    marginTop: 30,
    marginRight: 20,
  },
  modalView: {
    backgroundColor: '#f0c54e',
    borderRadius: 5,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  closeText: {
    alignSelf: 'flex-end',
    fontSize: 18,
  },
  optionText: {
    paddingVertical: 8,
    fontSize: 16,
  },
  container: {
    flex: 1,
    backgroundColor: '#333333',
  },
  header: {
    backgroundColor: '#f0c54e',
    alignItems: 'center',
    paddingVertical: 10,
  },
  logo: {
    width: 250,
    height: 50,
  },
  infoTextContainer: {
    paddingHorizontal: 20,
    paddingTop: 5,
    paddingBottom: 5,
    flexDirection: 'row',
    justifyContent: 'center',
    backgroundColor: '#333333',
  },
  infoContainer: {
    paddingHorizontal: 20,
    paddingBottom: 10,
    paddingTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#333333',
    marginBottom: 5,
  },
  infoText: {
    color: '#FFFFFF',
    fontSize: 20,
  },
  map: {
    flex: 1,
    width: '100%',
    height: '50%',
  },
  buttonContainer: {
    alignItems: 'center',
    paddingTop: 20,
  },
  button: {
    backgroundColor: '#f0c54e',
    width: 170,
    alignItems: 'center',
    padding: 10,
    borderRadius: 8,
  },
  buttonText: {
    color: '#333333',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default UserPassengerHomeScreen;
