import { socket } from "@/contexts/SocketContext/socket";
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Modal,
} from "react-native";
import MapView, { PROVIDER_GOOGLE, Marker } from "react-native-maps";
import * as Location from "expo-location"; // Updated import for expo-location

import { useLocation } from "@/contexts/Location";
import AppHeader from "./AppHeader";
import { useAuth } from "@/contexts/AuthContext";
import { getItem } from "@/utils/AsyncStorage";
import busIcon from '../assets/busicon.png'; 


async function postReport(type, user, location) {
  const token = await getItem("token");
  try {
    return fetch("https://tfts.yalin.app/reports", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        notifier: user.id,
        type: type,
        plate: "06 C 123",
        route: "Çankaya",
        location: {
          latitude: location.latitude,
          longitude: location.longitude,
        },
      }),
    }).then((response) => {
      return response.json();
    });
  } catch (error) {
    console.error("Error posting report:", error);
    return { error };
  }
}

const UserPassengerHomeScreen = () => {
  const capacity = 10;
  const [isRegistered, setIsRegistered] = useState(false);
  const [userCount, setUserCount] = useState(7);
  const [fooEvents, setFooEvents] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [region, setRegion] = useState(null);
  const { logout, user } = useAuth();
  const { location } = useLocation();

  const [isPopUpVisible, setIsPopUpVisible] = useState(false);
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
      postReport(selectedNotificationType, user, userLocation);
    } catch (error) {
      console.error("Error sending notification: ", error);
    }
    setSelectedNotificationType(null);
    setIsNotificationModalVisible(false);
    setIsPopUpVisible(false);
  };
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
  useEffect(() => {
    socket.connect();
    socket.emit("hello", { type: "passenger" });
    function onFooEvent(value) {
      //console.log({ fooEvents });
      setFooEvents((fooEvents) => [
        ...fooEvents.filter((event) => event.driverId !== value.driverId),
        value,
      ]);
    }
    const inr = setInterval(() => {
      //console.log("emitting");
      socket.emit("whereUat");
    }, 1000);
    socket.on("hereIam", onFooEvent);
    //console.log(fooEvents);

    return () => {
      socket.off("hereIam", onFooEvent);
      clearInterval(inr);
    };
  }, [fooEvents]);

  const requestLocationPermission = async () => {
    if (Platform.OS === "android") {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: "Geolocation Permission",
            message: "Can we access your location?",
            buttonNeutral: "Ask Me Later",
            buttonNegative: "Cancel",
            buttonPositive: "OK",
          }
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          console.log("You can use Geolocation");
          return true;
        } else {
          console.log("You cannot use Geolocation");
          return false;
        }
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return true; // Non Android
  };
  const getUserCurrentLocation = async () => {
    /* const permissionGranted = await requestLocationPermission();
    if (permissionGranted) { */
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === "granted") {
        const location = await Location.getCurrentPositionAsync({
          enableHighAccuracy: true,
        });
        console.log({ location });
        const { latitude, longitude } = location.coords;
        setUserLocation({ latitude, longitude });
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
  useEffect(() => {
    getUserCurrentLocation();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require("@/assets/tftslogo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <TouchableOpacity onPressIn={openPopUp} style={styles.popupTrigger}>
          <View style={styles.iconContainer}>
            <Image
              source={require("@/assets/usericon.png")}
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
              <TouchableOpacity onPressIn={closePopUp}>
                <Text style={styles.closeText}>X</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPressIn={() => {
                  /*Settings Logic */
                }}
              >
                <Text style={styles.optionText}>Settings</Text>
              </TouchableOpacity>
              <TouchableOpacity onPressIn={logout}>
                <Text style={styles.optionText}>Logout</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
      <View style={styles.infoTextContainer}>
        <Text style={[styles.infoText, { color: "#f0c54e" }]}>
          Your Car is Here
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
        region={region} // Set the region to focus on user's location
      >
        {location && (
          <Marker
            coordinate={{
              latitude: location.latitude,
              longitude: location.longitude,
            }}
            title="Your Location"
            description="Here you are"
          />
        )}
        {fooEvents
          .filter((foo) => foo.location)
          .map((foo) => (
            <Marker
              key={foo.driverId}
              coordinate={foo.location}
              title={"Driver: " + foo.driverId}
              description="Here you are"
              image={busIcon}
            />
          ))}
      </MapView>
      <View style={styles.infoContainer}>
        <Text style={[styles.infoText, { color: "#f0c54e" }]}>
          Capacity: {capacity}
        </Text>
        <Text style={[styles.infoText, { color: "#f0c54e" }]}>
          Left: {capacity - userCount}{" "}
        </Text>
      </View>
      <Modal
        animationType="fade"
        transparent={true}
        visible={isPopUpVisible}
        onRequestClose={closePopUp}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <TouchableOpacity onPressIn={closePopUp}>
              <Text style={styles.closeText}>X</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPressIn={() => {
                /*Settings Logic */
              }}
            >
              <Text style={styles.optionText}>Settings</Text>
            </TouchableOpacity>
            <TouchableOpacity onPressIn={logout}>
              <Text style={styles.optionText}>Logout</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
      <View style={styles.button1Container}>
        <TouchableOpacity
          style={[
            styles.button1,
            { backgroundColor: "#f0c54e", width: 300, marginBottom: 5 },
          ]}
          onPressIn={toggleRegistration}
        >
          <Text style={[styles.button1Text, { fontSize: 20 }]}>
            {isRegistered ? "Unregister from Car" : "Register to Car"}
          </Text>
        </TouchableOpacity>
      </View>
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
  popupTrigger: {
    position: "absolute",
    top: 15,
    right: 20,
    zIndex: 999,
    backgroundColor: "#f0c54e",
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
  container: {
    flex: 1,
    backgroundColor: "#333333",
  },
  header: {
    backgroundColor: "#f0c54e",
    alignItems: "center",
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
    flexDirection: "row",
    justifyContent: "center",
    backgroundColor: "#333333",
  },
  infoContainer: {
    paddingHorizontal: 20,
    paddingBottom: 5,
    paddingTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#333333",
    marginBottom: 5,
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
  button1Container: {
    alignItems: "center",
  },
  button1: {
    backgroundColor: "#f0c54e",
    width: 170,
    alignItems: "center",
    padding: 10,
    borderRadius: 8,
  },
  button1Text: {
    color: "#333333",
    fontSize: 18,
    fontWeight: "bold",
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

export default UserPassengerHomeScreen;
