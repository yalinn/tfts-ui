import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
  FlatList,
} from "react-native";
import MapView, { PROVIDER_GOOGLE, Marker } from "react-native-maps";
import * as Location from "expo-location";
import { socket } from "@/contexts/SocketContext/socket";
import { useLocation } from "@/contexts/Location";
import AppMap from "./AppMap";
import busIcon from "../assets/busicon.png";
import { getItem } from "@/utils/AsyncStorage";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigation } from "@react-navigation/native";

const UserDriverHomeScreen = () => {
  const capacity = 10;
  const [userCount, setUserCount] = useState(0);
  const [isRouteStarted, setIsRouteStarted] = useState(false);
  const [isCarFull, setIsCarFull] = useState(false);
  const [region, setRegion] = useState(null);
  const { location, setLocation } = useLocation();
  const { user } = useAuth();
  const navigation = useNavigation();

  const [routes, setRoutes] = useState([]);
  const [filteredRoutes, setFilteredRoutes] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [isRouteSelectionVisible, setIsRouteSelectionVisible] = useState(false);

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

  const fetchRoutes = async () => {
    const token = await getItem("token");
    try {
      const response = await fetch("https://tfts.yalin.app/roads", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      setRoutes(data);
      setFilteredRoutes(data);
    } catch (error) {
      console.error("Error fetching routes: ", error);
      setRoutes([]);
      setFilteredRoutes([]);
    }
  };

  const registerToLine = async (line) => {
    const token = await getItem("token");
    try {
      const response = await fetch(`https://tfts.yalin.app/users/${user.id}/line`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ line }),
      });
      if (!response.ok) {
        throw new Error("Failed to register to line");
      }
    } catch (error) {
      console.error("Error registering to line: ", error);
    }
  };

  const unregisterFromLine = async () => {
    const token = await getItem("token");
    try {
      const response = await fetch(`https://tfts.yalin.app/users/${user.id}/line`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (!response.ok) {
        throw new Error("Failed to unregister from line");
      }
    } catch (error) {
      console.error("Error unregistering from line: ", error);
    }
  };

  useEffect(() => {
    fetchRoutes();
  }, []);

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query === "") {
      setFilteredRoutes(routes);
    } else {
      const filtered = routes.filter((route) =>
        route.name.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredRoutes(filtered);
    }
  };

  const handleNavigateToRouteDetails = (routeId) => {
    navigation.navigate("RouteDetails", { routeId });
  };

  const handleSelectRoute = (route) => {
    setSelectedRoute(route);
    registerToLine(route.name);
    setIsRouteSelectionVisible(false);
  };

  const handleUnregister = () => {
    unregisterFromLine();
    setSelectedRoute(null);
  };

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
          onPress={() => setIsRouteSelectionVisible(true)}
        >
          <Text style={[styles.buttonText, { fontSize: 20 }]}>
            Change Current Route
          </Text>
        </TouchableOpacity>
        {selectedRoute && (
          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#f0c54e" }]}
            onPress={handleUnregister}
          >
            <Text style={[styles.buttonText, { fontSize: 20 }]}>
              Unregister from Line
            </Text>
          </TouchableOpacity>
        )}
      </View>
      <Modal
        animationType="fade"
        transparent={true}
        visible={isRouteSelectionVisible}
        onRequestClose={() => setIsRouteSelectionVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPressOut={() => setIsRouteSelectionVisible(false)}
        >
          <View style={styles.modalView}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search routes"
              value={searchQuery}
              onChangeText={handleSearch}
            />
            <FlatList
              data={filteredRoutes}
              renderItem={({ item }) => (
                <View style={styles.routeItem}>
                  <Text style={styles.routeText}>{item.name}</Text>
                  <TouchableOpacity
                    style={styles.detailsButton}
                    onPress={() => handleNavigateToRouteDetails(item.id)}
                  >
                    <Text style={styles.detailsButtonText}>Details</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.detailsButton}
                    onPress={() => handleSelectRoute(item)}
                  >
                    <Text style={styles.detailsButtonText}>Select</Text>
                  </TouchableOpacity>
                </View>
              )}
              keyExtractor={(item) => item.id}
            />
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setIsRouteSelectionVisible(false)}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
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
    justifyContent: "center",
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
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalView: {
    width: "80%",
    backgroundColor: "#f0c54e",
    borderRadius: 15,
    padding: 10,
    alignItems: "center",
  },
  searchInput: {
    backgroundColor: "#fff",
    borderRadius: 5,
    padding: 10,
    marginVertical: 10,
    width: "100%",
  },
  routeItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#000000",
  },
  routeText: {
    fontSize: 16,
  },
  detailsButton: {
    backgroundColor: "#333333",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
    marginHorizontal: 5,
  },
  detailsButtonText: {
    color: "#f0c54e",
    fontSize: 16,
  },
  closeButton: {
    backgroundColor: "#333333",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
    marginTop: 10,
  },
  closeButtonText: {
    color: "#f0c54e",
    fontSize: 18,
  },
});

export default UserDriverHomeScreen;
