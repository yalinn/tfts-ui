import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
} from "react-native";
import MapView, { PROVIDER_GOOGLE, Marker } from "react-native-maps";
import * as Location from "expo-location";
import { socket } from "@/contexts/SocketContext/socket";
import { useLocation } from "@/contexts/Location";
import AppMap from "./AppMap";
import busIcon from "../assets/busicon.png";
import { getItem } from "@/utils/AsyncStorage";
import { useAuth } from "@/contexts/AuthContext";

const UserDriverHomeScreen = () => {
  const capacity = 10;
  const [userCount, setUserCount] = useState(0);
  const [isRouteStarted, setIsRouteStarted] = useState(false);
  const [isCarFull, setIsCarFull] = useState(false);
  const [region, setRegion] = useState(null);
  const { location, setLocation } = useLocation();
  const { user } = useAuth();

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
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === "granted") {
        const location = await Location.getCurrentPositionAsync({
          enableHighAccuracy: true,
        });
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
      }
    } catch (error) {
      console.error("Error fetching location: ", error);
    }
  };

  const toggleRoute = () => {
    setIsRouteStarted((prev) => !prev);
    if (!isRouteStarted) {
      getUserCurrentLocation();
    }
  };

  const [isNotificationModalVisible, setIsNotificationModalVisible] = useState(false);
  const [selectedNotificationType, setSelectedNotificationType] = useState(null);

  const handleSelectNotificationType = (type) => {
    setSelectedNotificationType((prevType) => (prevType === type ? null : type));
  };

  const postReport = async (type, user, location, route) => {
    const token = await getItem("token");
    try {
      const response = await fetch("https://tfts.yalin.app/reports", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          type,
          notifier: user.id,
          location,
          route,
          plate: "06 C 2000", // Assuming the plate is constant
        }),
      });
      if (!response.ok) {
        throw new Error("Failed to send report");
      }
    } catch (error) {
      console.error("Error sending notification: ", error);
    }
  };

  const handleSendNotification = () => {
    console.log(`Sending ${selectedNotificationType} notification`);
    try {
      postReport(selectedNotificationType, user, location, "Batikent"); // Assuming route is "Batikent"
    } catch (error) {
      console.error("Error sending notification: ", error);
    }
    setSelectedNotificationType(null);
    setIsNotificationModalVisible(false);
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
      <AppMap />
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#f0c54e" }]}
          onPress={toggleRoute}
        >
          <Text style={[styles.buttonText, { fontSize: 27 }]}>
            {isRouteStarted ? "End Route" : "Start Route"}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#f0c54e" }]}
          onPress={() => setIsNotificationModalVisible((prev) => !prev)}
        >
          <Text style={[styles.buttonText, { fontSize: 20 }]}>
            Emergency Problem?
          </Text>
        </TouchableOpacity>
      </View>
      <Modal
        animationType="fade"
        transparent={true}
        visible={isNotificationModalVisible}
        onRequestClose={() => setIsNotificationModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.notificationModalCenteredView}
          activeOpacity={1}
          onPressOut={() => setIsNotificationModalVisible(false)}
        >
          <TouchableOpacity
            style={styles.notificationModalView}
            activeOpacity={1}
            onPress={() => {}}
          >
            {["Kaza", "Yolda Kalma", "Gecikme Var", "Ayakta Yolcu"].map(
              (type) => (
                <TouchableOpacity
                  key={type}
                  onPress={() => handleSelectNotificationType(type)}
                  style={[
                    styles.optionButton,
                    selectedNotificationType === type && styles.selectedOption,
                  ]}
                >
                  <Text style={styles.optionText}>{type}</Text>
                </TouchableOpacity>
              )
            )}
            <TouchableOpacity
              onPress={handleSendNotification}
              disabled={!selectedNotificationType}
              style={[
                styles.sendButton,
                !selectedNotificationType && styles.disabledSendButton,
              ]}
            >
              <Text style={styles.sendButtonText}>Send Notification</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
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
  buttonContainer: {
    alignItems: "center",
    paddingVertical: 5,
  },
  button: {
    backgroundColor: "#f0c54e",
    width: "80%",
    alignItems: "center",
    padding: 10,
    borderRadius: 8,
    marginVertical: 5,
  },
  buttonText: {
    color: "#333333",
    fontSize: 18,
    fontWeight: "bold",
  },
  notificationModalCenteredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  notificationModalView: {
    width: "60%",
    backgroundColor: "#f0c54e",
    borderRadius: 15,
    padding: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  optionButton: {
    backgroundColor: "#f0c54e",
    borderRadius: 10,
    padding: 10,
    marginVertical: 0,
    width: "100%",
    alignItems: "center",
  },
  selectedOption: {
    backgroundColor: "#3333330f",
  },
  optionText: {
    fontSize: 16,
    color: "#333333",
  },
  sendButton: {
    backgroundColor: "#32a852",
    borderRadius: 5,
    padding: 10,
    marginVertical: 5,
    width: "100%",
    alignItems: "center",
  },
  disabledSendButton: {
    backgroundColor: "#ccc",
  },
  sendButtonText: {
    fontSize: 16,
    color: "#fff",
  },
});

export default UserDriverHomeScreen;
