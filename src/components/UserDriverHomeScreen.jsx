import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Modal,
} from "react-native";
import MapView, { PROVIDER_GOOGLE, Marker } from "react-native-maps";

import { socket } from "@/contexts/SocketContext/socket";
import { useLocation } from "@/contexts/Location";
import AppHeader from "./AppHeader";

const UserDriverHomeScreen = () => {
  const capacity = 40;
  const [userCount, setUserCount] = useState(0);
  const [isRouteStarted, setIsRouteStarted] = useState(false);
  const [isCarFull, setIsCarFull] = useState(false);
  const { location, getUserCurrentLocation } = useLocation();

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
    });
    return () => {
      socket.off("whereUat");
    };
  }, [location]);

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

  return (
    <View style={styles.container}>
      <AppHeader />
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
          latitude: 39.85997,
          longitude: 32.93345,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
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
      </MapView>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#f0c54e", width: 300 }]}
          onPress={toggleRoute}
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
