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
      routeName: "route 1",
      date: 1711402636,
      plate: "06 C 123",
      location: {
        latitude: 39.92113,
        longitude: 32.85399,
      },
      notifierID: "c9a7b1b0-7b1b-4b1b-8b1b-7b1b7b1b7b1b",
    },
    {
      id: "b9a7b1b0-7b1b-4b1b-8b1b-8b1b7b1b7b1b",
      type: "road",
      title: "Kaza",
      routeName: "route 2",
      date: 1711402636,
      plate: "06 C 123",
      location: {
        latitude: 39.50113,
        longitude: 32.85399,
      },
      notifierID: "c9a7b1b0-7b1b-4b1b-8b1b-8b1b7b1b7b1b",
    },
    {
      id: "b9a7b1b0-7b1b-4b1b-8b1b-9b1b7b1b7b1b",
      type: "road",
      title: "Kaza",
      routeName: "route 2",
      date: 1711402636,
      plate: "06 C 123",
      location: {
        latitude: 39.92113,
        longitude: 32.50399,
      },
      notifierID: "c9a7b1b0-7b1b-4b1b-8b1b-9b1b7b1b7b1b",
    },
    {
      id: "b9a7b1b0-7b1b-4b1b-8b1b-1b1b7b1b7b1b",
      type: "road",
      title: "Kaza",
      routeName: "route 2",
      date: 1711402636,
      plate: "06 C 123",
      location: {
        latitude: 39.88113,
        longitude: 32.88399,
      },
      notifierID: "c9a7b1b0-7b1b-4b1b-8b1b-1b1b7b1b7b1b",
    },
    {
      id: "b9a7b1b0-7b1b-4b1b-8b1b-2b1b7b1b7b1b",
      type: "road",
      title: "Kaza",
      routeName: "route 1",
      date: 1711402636,
      plate: "06 C 123",
      location: {
        latitude: 39.90113,
        longitude: 32.88399,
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
  });
  
  export default AdminNotificationsScreen;