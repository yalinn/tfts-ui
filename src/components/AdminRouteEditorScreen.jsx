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
import { useAuth } from "@/contexts/AuthContext";

const AdminRouteEditorScreen = () => {
  const [fooEvents, setFooEvents] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [region, setRegion] = useState(null);
  const { logout } = useAuth();
  const [isPopUpVisible, setIsPopUpVisible] = useState(false);
  const openPopUp = () => {
    setIsPopUpVisible(true);
  };

  const closePopUp = () => {
    setIsPopUpVisible(false);
  };

  const [markers, setMarkers] = useState([]);
  const [isEditing, setIsEditing] = useState(false);

  const toggleEditing = () => {
    setIsEditing(!isEditing);
  };

  const updateMarker = (index, coordinate) => {
    const newMarkers = [...markers];
    newMarkers[index].coordinate = coordinate;
    setMarkers(newMarkers);
  };

  const updateMarkerName = (index, name) => {
    const newMarkers = [...markers];
    newMarkers[index].name = name;
    setMarkers(newMarkers);
  };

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
              <TouchableOpacity onPressIn={logout}>
                <Text style={styles.optionText}>Logout</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
      //end of header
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
        {userLocation && (
          <Marker
            coordinate={{
              latitude: userLocation.latitude,
              longitude: userLocation.longitude,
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
            />
          ))}
      </MapView>
      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={[
            styles.button1,
            { backgroundColor: "#f0c54e", width: 100, marginBottom: 5 },
          ]}
          onPressIn={0}
        >
          <Text style={[styles.button1Text, { fontSize: 20 }]}>Add Route</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.button2,
            { backgroundColor: "#f0c54e", width: 100, marginBottom: 5 },
          ]}
          onPressIn={1}
        >
          <Text style={[styles.button2Text, { fontSize: 20 }]}>Edit Route</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.button3,
            { backgroundColor: "#f0c54e", width: 100, marginBottom: 5 },
          ]}
          onPressIn={2}
        >
          <Text style={[styles.button3Text, { fontSize: 20 }]}>Save</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex",
    backgroundColor: "#333333",
  },
  header: {
    backgroundColor: "#f0c54e",
    alignItems: "center",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    paddingVertical: 10,
  },
  logo: {
    width: 250,
    height: 50,
  },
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
  map: {
    flex: 1,
    width: "100%",
    height: "50%",
  },
  buttonsContainer: {
    alignItems: "center",
  },
  button1: {
    backgroundColor: "#f0c54e",
    width: 100,
    alignItems: "center",
    padding: 5,
    borderRadius: 8,
  },
  button1Text: {
    color: "#333333",
    fontSize: 18,
    fontWeight: "bold",
  },
  button2: {
    backgroundColor: "#f0c54e",
    width: 100,
    alignItems: "center",
    padding: 5,
    borderRadius: 8,
  },
  button2Text: {
    color: "#333333",
    fontSize: 18,
    fontWeight: "bold",
  },
  button3: {
    backgroundColor: "#f0c54e",
    width: 100,
    alignItems: "center",
    padding: 5,
    borderRadius: 8,
  },
  button3Text: {
    color: "#333333",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default AdminRouteEditorScreen;
