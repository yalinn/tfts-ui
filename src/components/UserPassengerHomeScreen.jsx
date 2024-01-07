import { socket } from "@/context/SocketContext/socket";
import React, { useEffect, useState } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import MapView, { PROVIDER_GOOGLE } from "react-native-maps";

const UserPassengerHomeScreen = () => {
  const capacity = 10;
  const [isRegistered, setIsRegistered] = useState(false);
  const [userCount, setUserCount] = useState(7);
  const [fooEvents, setFooEvents] = useState([]);

  const toggleRegistration = () => {
    setIsRegistered((prevState) => !prevState);
    setUserCount((prevCount) => (isRegistered ? prevCount - 1 : prevCount + 1));
  };
  useEffect(() => {
    socket.connect();
    socket.emit("hello", { type: "passenger" });
    function onFooEvent(value) {
      console.log({ fooEvent: value });
      setFooEvents((fooEvents) => [...fooEvents, value]);
    }
    const inr = setInterval(() => {
      socket.emit("whereUat", { id: socket.id });
    }, 1000);
    socket.on("hereIam", onFooEvent);

    return () => {
      socket.off("hereIam", onFooEvent);
      clearInterval(inr);
    };
  }, [fooEvents]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require("@/assets/TftsLogo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
      <View style={styles.infoTextContainer}>
        <Text style={[styles.infoText, { color: "#f0c54e" }]}>
          Your Car is Here
        </Text>
      </View>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        // Map Configs
      />
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[
            styles.button,
            { backgroundColor: "#f0c54e", width: 300, marginBottom: 5 },
          ]}
          onPress={toggleRegistration}
        >
          <Text style={[styles.buttonText, { fontSize: 20 }]}>
            {isRegistered ? "Unregister from Car" : "Register to Car"}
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
    </View>
  );
};

const styles = StyleSheet.create({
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
    paddingBottom: 10,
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
});

export default UserPassengerHomeScreen;
