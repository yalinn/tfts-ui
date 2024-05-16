import { socket } from "@/contexts/SocketContext/socket";
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Pressable,
  FlatList,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import MapView, { PROVIDER_GOOGLE, Marker } from "react-native-maps";
import * as Location from "expo-location"; // Updated import for expo-location
import { useAuth } from "@/contexts/AuthContext";
import { Link, useRouter } from "expo-router";
import busIcon from '../assets/busicon.png'; 


const dummyNotifications = [
  {
    id: "b9a7b1b0-7b1b-4b1b-8b1b-7b1b7b1b7b1b",
    type: "type 1",
    created_at: "2024-04-29T20:52:47Z",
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
    created_at: "2024-04-29T20:52:47Z",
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
    created_at: "2024-04-29T20:52:47Z",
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
    created_at: "2024-04-29T20:52:47Z",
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
    created_at: "2024-04-29T20:52:47Z",
    plate: "06 C 123",
    route: "balgat",
    location: {
      latitude: 39.92113,
      longitude: 32.85399,
    },
    notifierID: "c9a7b1b0-7b1b-4b1b-8b1b-2b1b7b1b7b1b",
  },
];
async function fetchNotifications() {
  try {
    return await fetch("https://tfts.yalin.app/reports", {
      headers: {
        "Content-Type": "application/json",
      },
    }).then((response) => response.json());
  } catch (error) {
    return dummyNotifications;
  }
}

const getTimePassed = (timestamp) => {
  const now = Date.now();
  const timePassed = now - timestamp; // convert timestamp to milliseconds
  const secondsPassed = Math.floor(timePassed / 1000);

  if (secondsPassed < 60) {
    return `${secondsPassed} seconds ago`;
  }
  const minutesPassed = Math.floor(secondsPassed / 60);
  if (minutesPassed < 60) {
    return `${minutesPassed} minutes ago`;
  }
  const hoursPassed = Math.floor(minutesPassed / 60);
  if (hoursPassed < 24) {
    return `${hoursPassed} hours ago`;
  }
  const daysPassed = Math.floor(hoursPassed / 24);
  return `${daysPassed} days ago`;
};

const UserAdminHomeScreen = () => {
  const [notifications, setNotifications] = useState([]);
  const capacity = 10;
  const [isRegistered, setIsRegistered] = useState(false);
  const [userCount, setUserCount] = useState(7);
  const [fooEvents, setFooEvents] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [region, setRegion] = useState(null);
  const [markerCoordinates, setMarkerCoordinates] = useState(null);
  const { logout } = useAuth();

  const [isPopUpVisible, setIsPopUpVisible] = useState(false);
  const router = useRouter();
  const openPopUp = () => {
    setIsPopUpVisible(true);
  };

  const closePopUp = () => {
    setIsPopUpVisible(false);
  };

  useEffect(() => {
    fetchNotifications().then((notifications) => {
      setNotifications(notifications);
    });
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity onPressIn={() => {}}>
      <View style={styles.notificationItem}>
        <Text style={styles.notificationText}>
          {item.type.charAt(0).toUpperCase() + item.type.slice(1)}: In{" "}
          {item.route.charAt(0).toUpperCase() + item.route.slice(1)} Route{" "}
          {getTimePassed(new Date(item.created_at).getTime())}
        </Text>
      </View>
    </TouchableOpacity>
  );

  useEffect(() => {
    socket.connect();
    socket.emit("hello", { type: "passenger" });
    function onFooEvent(value) {
      console.log({ fooEvents });
      setFooEvents((fooEvents) => [
        ...fooEvents.filter((event) => event.driverId !== value.driverId),
        value,
      ]);
    }
    const inr = setInterval(() => {
      /* console.log("emitting"); */
      socket.emit("whereUat");
    }, 1000);
    socket.on("hereIam", onFooEvent);
    console.log(fooEvents);

    return () => {
      socket.off("hereIam", onFooEvent);
      clearInterval(inr);
    };
  }, [fooEvents]);

  const handlePress = (e) => {
    console.log(markerCoordinates);
    setMarkerCoordinates(null);
    if (markerCoordinates) {
      setMarkerCoordinates(null);
    } else {
      setMarkerCoordinates(e.nativeEvent.coordinate);
    }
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
                  console.log("asdsad")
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
      <View style={styles.container}>
        <View style={styles.notificationContainer}>
          <FlatList
            horizontal
            data={notifications}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
          />
        </View>
        <View style={styles.mapContainer}>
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
            onPressIn={handlePress}
          >
            {userLocation && (
              <Marker
                coordinate={{
                  latitude: userLocation.latitude,
                  longitude: userLocation.longitude,
                }}
                title="Your Location"
                description="Here you are"
                image={busIcon}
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
                />
              ))}
            {markerCoordinates && (
              <Marker
                coordinate={markerCoordinates}
                title="Selected Position"
                description="ye"
              >
                <Text>konum</Text>
              </Marker>
            )}
          </MapView>
        </View>
      </View>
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
      <View style={styles.buttonsContainer}>
        <Link
          href={"/routes"}
          style={[
            styles.button1,
            {
              backgroundColor: "#f0c54e",
              width: 190,
              height: 40,
              marginBottom: 5,
            },
          ]}
          asChild
        >
          <Pressable>
            <Text style={[styles.button1Text, { fontSize: 20 }]}>Routes</Text>
          </Pressable>
        </Link>
        <Link
          href={"/notifications"}
          style={[
            styles.button2,
            {
              backgroundColor: "#f0c54e",
              width: 190,
              height: 40,
              marginBottom: 5,
            },
          ]}
          asChild
        >
          <Pressable>
            <Text style={[styles.button2Text, { fontSize: 20 }]}>
              Notifications
            </Text>
          </Pressable>
        </Link>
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
  mapContainer: {
    flex: 1,
  },
  map: {
    flex: 1,
    width: "100%",
  },
  buttonsContainer: {
    justifyContent: "center",
    flexDirection: "row",
  },
  button1: {
    backgroundColor: "#f0c54e",
    width: 190,
    alignItems: "center",
    padding: 5,
    borderRadius: 8,
    marginHorizontal: 5,
  },
  button1Text: {
    color: "#333333",
    fontSize: 18,
    fontWeight: "bold",
  },
  button2: {
    backgroundColor: "#f0c54e",
    width: 190,
    alignItems: "center",
    padding: 5,
    borderRadius: 8,
  },
  button2Text: {
    color: "#333333",
    fontSize: 18,
    fontWeight: "bold",
  },
  notificationContainer: {
    maxHeight: 50, // adjust this value as needed
  },
  notificationItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 5,
    backgroundColor: "#f0c54e",
    margin: 2,
    borderRadius: 5,
    maxHeight: 35,
  },
  notificationText: {
    fontSize: 18,
  },
});

export default UserAdminHomeScreen;

import Svg, { Path } from "react-native-svg";

export function IconBxsMapPin(props) {
  return (
    <Svg viewBox="0 0 24 24" fill="red" height="1rem" width="1rem" {...props}>
      <Path d="M12 17l1-2V9.858c1.721-.447 3-2 3-3.858 0-2.206-1.794-4-4-4S8 3.794 8 6c0 1.858 1.279 3.411 3 3.858V15l1 2z" />
      <Path d="M16.267 10.563l-.533 1.928C18.325 13.207 20 14.584 20 16c0 1.892-3.285 4-8 4s-8-2.108-8-4c0-1.416 1.675-2.793 4.267-3.51l-.533-1.928C4.197 11.54 2 13.623 2 16c0 3.364 4.393 6 10 6s10-2.636 10-6c0-2.377-2.197-4.46-5.733-5.437z" />
    </Svg>
  );
}
