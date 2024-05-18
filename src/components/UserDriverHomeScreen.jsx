import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Modal,
  PermissionsAndroid,
  Platform,
} from "react-native";
import MapView, { PROVIDER_GOOGLE, Marker } from "react-native-maps";
import * as Location from "expo-location";
import { socket } from "@/contexts/SocketContext/socket";
import { useLocation } from "@/contexts/Location";
import AppHeader from "./AppHeader";
import busIcon from "../assets/busicon.png";

const UserDriverHomeScreen = () => {
  const capacity = 10;
  const [userCount, setUserCount] = useState(0); // User countu socketten al gostert
  const [isRouteStarted, setIsRouteStarted] = useState(false);
  const [isCarFull, setIsCarFull] = useState(false);
  const [region, setRegion] = useState(null);
  const { location, setLocation } = useLocation();

  useEffect(() => {
    socket.on("whereUat", (data) => {
      socket.emit("hereIam", {
        ...data,
        driverId: socket.id,
        location: location,
      });
      setRegion({
        latitude: location?.latitude,
        longitude: location?.longitude,
        latitudeDelta: 0.015,
        longitudeDelta: 0.015,
      });
    });
    return () => {
      socket.off("whereUat");
    };
  }, [location]);

  const getUserCurrentLocation = async () => {
    /* const permissionGranted = await requestLocationPermission();
    if (permissionGranted) { */
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === "granted") {
        const location = await Location.getCurrentPositionAsync({
          enableHighAccuracy: true,
        });
        //console.log({ location });
        const { latitude, longitude } = location.coords;
        setLocation({ latitude, longitude });
        setRegion({
          latitude,
          longitude,
          latitudeDelta: 0.015,
          longitudeDelta: 0.015,
        });
      } else {
        console.error("Permission to access location was denied");
        // Handle denial of location permission here
      }
    } catch (error) {
      console.error("Error fetching location: ", error);
      // Handle other location-related errors here
      //await requestLocationPermission();
    }
    //}
  };

  const toggleRoute = () => {
    setIsRouteStarted((prev) => !prev);
    if (!isRouteStarted) {
      getUserCurrentLocation();
    }
  };

  const [isPopUpVisible, setIsPopUpVisible] = useState(false);

  const openPopUp = () => {
    setIsPopUpVisible(true);
  };

  const closePopUp = () => {
    setIsPopUpVisible(false);
  };
  const [isNotificationModalVisible, setIsNotificationModalVisible] =
    useState(false);
  const [selectedNotificationType, setSelectedNotificationType] =
    useState(null);

  const handleSelectNotificationType = (type) => {
    setSelectedNotificationType(type);
  };
  const handleSendNotification = () => {
    // Send the notification here
    console.log(`Sending ${selectedNotificationType} notification`);
    try {
      postReport(selectedNotificationType, user, location);
    } catch (error) {
      console.error("Error sending notification: ", error);
    }
    setSelectedNotificationType(null);
    setIsNotificationModalVisible(false);
    setIsPopUpVisible(false);
  };

  useEffect(() => {
    if (isRouteStarted) {
      socket.emit("start_route", {
        routeId: "1",
        location: getUserCurrentLocation(),
      });
    }
  }, [isRouteStarted]);

  return (
    <View style={styles.container}>
      <View style={styles.infoTextContainer}>
        <Text style={[styles.infoText, { color: "#f0c54e" }]}>
          Plate: 06 C 2000
        </Text>
        <Text style={[styles.infoText, { color: "#f0c54e" }]}>
          Rota: Batikent
        </Text>
      </View>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={{
          latitude: 39.92113,
          longitude: 32.85399,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
        region={region}
      >
        {location && (
          <Marker
            coordinate={{
              latitude: location.latitude,
              longitude: location.longitude,
            }}
            title="Your Location"
            description="Here you are"
            image={busIcon}
          />
        )}
      </MapView>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#f0c54e", width: 300 }]}
          onPressIn={toggleRoute}
        >
          <Text style={[styles.buttonText, { fontSize: 27 }]}>
            {isRouteStarted ? "End Route" : "Start Route"}
          </Text>
        </TouchableOpacity>
      </View>
      <Modal
        animationType="fade"
        transparent={true}
        visible={isNotificationModalVisible}
        onRequestClose={() => setIsNotificationModalVisible(false)}
      >
        <View style={styles.notificationModalCenteredView}>
          <View style={styles.notificationModalView}>
            <TouchableOpacity
              onPressIn={() => setIsNotificationModalVisible(false)}
            >
              <Text style={styles.closeText}>X</Text>
            </TouchableOpacity>
            {["Kaza", "Yolda Kalma", "Araç Gelmedi", "Ayakta Kalma"].map(
              (type) => (
                <TouchableOpacity
                  key={type}
                  onPressIn={() => handleSelectNotificationType(type)}
                  style={
                    selectedNotificationType === type
                      ? { backgroundColor: "#3333330f" }
                      : {}
                  }
                >
                  <Text style={styles.optionText}>{type}</Text>
                </TouchableOpacity>
              )
            )}
            <TouchableOpacity
              onPressIn={handleSendNotification}
              disabled={!selectedNotificationType}
            >
              <Text style={styles.sendText}>Send Notification</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      <View style={styles.button2Container}>
        <TouchableOpacity
          style={[
            styles.button2,
            { backgroundColor: "#f0c54e", width: 300, marginBottom: 5 },
          ]}
          onPressIn={() => setIsNotificationModalVisible((prev) => !prev)}
        >
          <Text style={[styles.button2Text, { fontSize: 20 }]}>
            Emergency Problem?
          </Text>
        </TouchableOpacity>
      </View>
      
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#333333",
  },
  infoTextContainer: {
    paddingHorizontal: 20,
    paddingTop: 5,
    paddingBottom: 5,
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#333333",
  },
  
  infoText: {
    color: "#FFFFFF",
    fontSize: 20,
  },
  map: {
    flex: 1,
    width: "100%",
    height: "50%",
  },
  buttonContainer: {
    alignItems: "center",
    paddingTop: 20,
  },
  button: {
    backgroundColor: "#f0c54e",
    width: 170,
    alignItems: "center",
    padding: 10,
    borderRadius: 8,
  },
  buttonText: {
    color: "#333333",
    fontSize: 18,
    fontWeight: "bold",
  },
  centeredView: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "flex-end",
    marginTop: 30,
    marginRight: 20,
  },
  modalView: {
    backgroundColor: "#f0c54e",
    borderRadius: 5,
    padding: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  closeText: {
    alignSelf: "flex-end",
    fontSize: 18,
  },
  sendText: {
    paddingVertical: 8,
    fontSize: 16,
    backgroundColor: "#32a852",
  },
  optionText: {
    paddingVertical: 8,
    fontSize: 16,
  },
  button2Container: {
    alignItems: "center",
    paddingTop: 5,
    paddingBottom: 5,
  },
  button2: {
    backgroundColor: "#f0c54e",
    width: 170,
    alignItems: "center",
    padding: 10,
    borderRadius: 8,
  },
  button2Text: {
    color: "#333333",
    fontSize: 18,
    fontWeight: "bold",
  },
  notificationModalCenteredView: {
    position: "absolute",
    bottom: 100,
    right: 20,
    alignItems: "flex-end",
  },
  notificationModalView: {
    backgroundColor: "#f0c54e",
    borderRadius: 5,
    padding: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },

});

export default UserDriverHomeScreen;
