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

import { socket } from "@/contexts/SocketContext/socket";
import { useLocation } from "@/contexts/Location";
import AppHeader from "./AppHeader";
import busIcon from '../assets/busicon.png'; 


const UserDriverHomeScreen = () => {
  const capacity = 10;
  const [userCount, setUserCount] = useState(0);
  const [isRouteStarted, setIsRouteStarted] = useState(false);
  const [isCarFull, setIsCarFull] = useState(false);
  const [userLocation, setUserLocation] = useState(null);
  const [region, setRegion] = useState(null);
  const { logout } = useAuth();
  useEffect(() => {
    socket.connect();
    socket.emit("hello", { type: "driver" });
    socket.on("whereUat", (data) => {
      console.log({ data });
      socket.emit("hereIam", {
        ...data,
        driverId: socket.id,
        location: location,
      });
      setRegion({
        latitude: userLocation.latitude,
        longitude: userLocation.longitude,
        latitudeDelta: 0.015,
        longitudeDelta: 0.015,
      })
    });
    return () => {
      socket.off("whereUat");
    };
  }, [userLocation]);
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
        //console.log({ location });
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

  const handleIncrease = () => {
    if (!isCarFull) {
      if (userCount < capacity) {
        setUserCount(userCount + 1);
      } else {
        setIsCarFull(true);
      }
    } else {
      setIsCarFull(false);
    }
  };

  const handleDecrease = () => {
    if (userCount > 0) {
      setUserCount(userCount - 1);
      if (isCarFull) {
        setIsCarFull(false);
      }
    }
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

  const renderIncreaseDecreaseButton = () => {
    if (isCarFull) {
      return (
        <TouchableOpacity
          style={[styles.button, styles.carFullButton]}
          onPressIn={() => setIsCarFull(false)}
        >
          <Text style={styles.buttonText}>Car is Full</Text>
        </TouchableOpacity>
      );
    }
    return (
      <View style={styles.controlButtonsContainer}>
        <TouchableOpacity style={[styles.button]} onPressIn={handleIncrease}>
          <Text style={styles.buttonText}>Increase +</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button]} onPressIn={handleDecrease}>
          <Text style={styles.buttonText}>Decrease -</Text>
        </TouchableOpacity>
      </View>
    );
  };

  useEffect(() => {
    if (isRouteStarted) {
      getUserCurrentLocation();
    }
  }, [isRouteStarted]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require('@/assets/tftslogo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <TouchableOpacity onPressIn={openPopUp} style={styles.popupTrigger}>
      <View style={styles.iconContainer}>
        <Image
          source={require('@/assets/usericon.png')}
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
            <TouchableOpacity onPressIn={() => { /*Settings Logic */ }}>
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
          Plate: 06 C 2000
        </Text>
        <Text style={[styles.infoText, { color: "#f0c54e" }]}>
          Your vehicle is here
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
      <View style={styles.infoContainer}>
        <Text style={[styles.infoText, { color: "#f0c54e" }]}>
          {" "}
          Capacity: {capacity}
        </Text>
        <Text style={[styles.infoText, { color: "#f0c54e" }]}>
          Left: {capacity - userCount}{" "}
        </Text>
      </View>
      <IncreaseDecreaseButton
        isCarFull={isCarFull}
        setIsCarFull={setIsCarFull}
        handleDecrease={handleDecrease}
        handleIncrease={handleIncrease}
      />
    </View>
  );
};

const IncreaseDecreaseButton = ({
  isCarFull,
  setIsCarFull,
  handleDecrease,
  handleIncrease,
}) => {
  if (isCarFull) {
    return (
      <TouchableOpacity
        style={[styles.button, styles.carFullButton]}
        onPress={() => setIsCarFull(false)}
      >
        <Text style={styles.buttonText}>Car is Full</Text>
      </TouchableOpacity>
    );
  }
  return (
    <View style={styles.controlButtonsContainer}>
      <TouchableOpacity style={[styles.button]} onPress={handleIncrease}>
        <Text style={styles.buttonText}>Increase +</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.button]} onPress={handleDecrease}>
        <Text style={styles.buttonText}>Decrease -</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#333333',
  },
  infoTextContainer: {
    paddingHorizontal: 20,
    paddingTop: 5,
    paddingBottom: 5,
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#333333",
  },
  infoContainer: {
    paddingHorizontal: 20,
    paddingBottom: 10,
    paddingTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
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
  controlButtonsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20,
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
  carFullButton: {
    width: 300,
    marginVertical: 10,
    alignSelf: "center",
  },
  carFullButtonText: {
    color: "#333333",
    fontSize: 24,
    fontWeight: "bold",
  },
});

export default UserDriverHomeScreen;
