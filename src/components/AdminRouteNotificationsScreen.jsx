import { socket } from "@/contexts/SocketContext/socket";
import React, { useEffect, useState } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity,Modal } from "react-native";
import MapView, { PROVIDER_GOOGLE, Marker } from "react-native-maps";
import * as Location from "expo-location"; // Updated import for expo-location
import { useAuth } from "@/contexts/AuthContext";
const AdminRouteNotificationsScreen = () => {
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
  
  export default AdminRouteNotificationsScreen;