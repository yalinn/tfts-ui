import { socket } from "@/context/SocketContext/socket";
import React, { useEffect, useState } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity,Modal } from "react-native";
import MapView, { PROVIDER_GOOGLE, Marker } from "react-native-maps";
import * as Location from "expo-location"; // Updated import for expo-location
import { useAuth } from "@/context/AuthContext";

const AdminNotificationsScreen = () => {
  const { logout } = useAuth();
  const [isPopUpVisible, setIsPopUpVisible] = useState(false);

  const openPopUp = () => {
    setIsPopUpVisible(true);
  };

  const closePopUp = () => {
    setIsPopUpVisible(false);
  };
  const dummyNotifications = [
    {
      id: "b9a7b1b0-7b1b-4b1b-8b1b-7b1b7b1b7b1b",
      type: "type 1",
      date: 1711402636,
      plate: "06 C 123",
      route: "balgat",
      location: {
        latitude: 39.92113,
        longitude: 32.85399,
      },
      notifierID: "c9a7b1b0-7b1b-4b1b-8b1b-7b1b7b1b7b1b",
    },
    {
      id: "b9a7b1b0-7b1b-4b1b-8b1b-8b1b7b1b7b1b",
      type: "type 2",
      date: 1711402036,
      plate: "06 C 123",
      route: "kizilay",
      location: {
        latitude: 39.92113,
        longitude: 32.85399,
      },
      notifierID: "c9a7b1b0-7b1b-4b1b-8b1b-8b1b7b1b7b1b",
    },
    {
      id: "b9a7b1b0-7b1b-4b1b-8b1b-9b1b7b1b7b1b",
      type: "type 2",
      date: 1711382636,
      plate: "06 C 123",
      route: "batikent",
      location: {
        latitude: 39.92113,
        longitude: 32.85399,
      },
      notifierID: "c9a7b1b0-7b1b-4b1b-8b1b-9b1b7b1b7b1b",
    },
    {
      id: "b9a7b1b0-7b1b-4b1b-8b1b-1b1b7b1b7b1b",
      type: "type 1",
      date: 1711392936,
      plate: "06 C 123",
      route: "batikent",
      location: {
        latitude: 39.92113,
        longitude: 32.85399,
      },
      notifierID: "c9a7b1b0-7b1b-4b1b-8b1b-1b1b7b1b7b1b",
    },
    {
      id: "b9a7b1b0-7b1b-4b1b-8b1b-2b1b7b1b7b1b",
      type: "type 3",
      date: 1711400000,
      plate: "06 C 123",
      route: "balgat",
      location: {
        latitude: 39.92113,
        longitude: 32.85399,
      },
      notifierID: "c9a7b1b0-7b1b-4b1b-8b1b-2b1b7b1b7b1b",
    },
  ];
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
  });
  
  export default AdminNotificationsScreen;