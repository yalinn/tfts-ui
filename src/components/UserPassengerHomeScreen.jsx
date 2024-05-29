import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  FlatList,
} from "react-native";
import MapView, { PROVIDER_GOOGLE, Marker } from "react-native-maps";

import { useLocation } from "@/contexts/Location";
import { useAuth } from "@/contexts/AuthContext";
import { getItem } from "@/utils/AsyncStorage";
import busIcon from "@/assets/busicon.png";
import userIcon from "@/assets/usericon.png";
import AppMap from "./AppMap";
import { useSocket } from "@/contexts/SocketContext";

async function postReport(type, user, location, route) {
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
        route: route,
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

async function fetchRoutes() {
  try {
    const response = await fetch("https://tfts.yalin.app/roads", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    return await response.json();
  } catch (error) {
    console.error("Error fetching routes:", error);
    return [];
  }
}

async function registerToRoute(userId, routeId) {
  const token = await getItem("token");
  try {
    const response = await fetch(`https://tfts.yalin.app/users/${userId}/line`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        line: routeId,
      }),
    });
    return await response.json();
  } catch (error) {
    console.error("Error registering to route:", error);
    return { error };
  }
}

const UserPassengerHomeScreen = () => {
  const capacity = 10;
  const [userCount, setUserCount] = useState(7);
  const { logout, user } = useAuth();
  const { location } = useLocation();
  const { socket } = useSocket();
  const [route, setRoute] = useState("Çankaya"); // Assuming default route is "Çankaya"
  const [routes, setRoutes] = useState([]);
  const [isRouteModalVisible, setIsRouteModalVisible] = useState(false);
  const [isCarOnline, setIsCarOnline] = useState(false);

  const [isPopUpVisible, setIsPopUpVisible] = useState(false);
  const [isNotificationModalVisible, setIsNotificationModalVisible] =
    useState(false);
  const [selectedNotificationType, setSelectedNotificationType] =
    useState(null);

  useEffect(() => {
    fetchRoutes().then((fetchedRoutes) => {
      setRoutes(fetchedRoutes);
    });
  }, []);

  useEffect(() => {
    socket?.emit("join_route", { routeId: "1" });
  }, []);

  useEffect(() => {
    if (socket) {
      socket.on("bus_location", (data) => {
        if (data.route === route) {
          setIsCarOnline(true);
        }
      });

      socket.on("leave_route", (data) => {
        if (data.route === route) {
          setIsCarOnline(false);
        }
      });
    }

    return () => {
      if (socket) {
        socket.off("bus_location");
        socket.off("leave_route");
      }
    };
  }, [socket, route]);

  const handleSelectNotificationType = (type) => {
    setSelectedNotificationType((prevType) => (prevType === type ? null : type));
  };

  const handleSendNotification = () => {
    console.log(`Sending ${selectedNotificationType} notification`);
    try {
      postReport(selectedNotificationType, user, location, route);
    } catch (error) {
      console.error("Error sending notification: ", error);
    }
    setSelectedNotificationType(null);
    setIsNotificationModalVisible(false);
  };

  const openPopUp = () => {
    setIsPopUpVisible(true);
  };

  const closePopUp = () => {
    setIsPopUpVisible(false);
  };

  const openRouteModal = () => {
    setIsRouteModalVisible(true);
  };

  const closeRouteModal = () => {
    setIsRouteModalVisible(false);
  };

  const handleSelectRoute = async (selectedRoute) => {
    console.log(`Registering to route: ${selectedRoute.name}`);
    try {
      const result = await registerToRoute(user.id, selectedRoute.id);
      if (!result.error) {
        setRoute(selectedRoute.name);
      }
    } catch (error) {
      console.error("Error selecting route:", error);
    }
    setIsRouteModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.infoTextContainer}>
        <Text style={[styles.infoText, { color: "#f0c54e" }]}>
          Your Route is: {route}
        </Text>
        <Text style={[styles.statusText, { color: isCarOnline ? "green" : "red" }]}>
          {isCarOnline ? "En Route" : "Off Route"}
        </Text>
      </View>
      <AppMap />

      <Modal
        animationType="fade"
        transparent={true}
        visible={isPopUpVisible}
        onRequestClose={closePopUp}
      >
        <TouchableOpacity
          style={styles.centeredView}
          activeOpacity={1}
          onPressOut={closePopUp}
        >
          <TouchableOpacity
            style={styles.modalView}
            activeOpacity={1}
            onPress={() => {}}
          >
            <TouchableOpacity onPressIn={logout} style={styles.logoutButton}>
              <Text style={styles.logoutButtonText}>Logout</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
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
            {["Kaza", "Yolda Kalma", "Araç Gelmedi", "Ayakta Kaldım"].map(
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
      <Modal
        animationType="fade"
        transparent={true}
        visible={isRouteModalVisible}
        onRequestClose={closeRouteModal}
      >
        <TouchableOpacity
          style={styles.notificationModalCenteredView}
          activeOpacity={1}
          onPressOut={closeRouteModal}
        >
          <TouchableOpacity
            style={styles.notificationModalView}
            activeOpacity={1}
            onPress={() => {}}
          >
            <FlatList
              data={routes}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => handleSelectRoute(item)}
                  style={styles.optionButton}
                >
                  <Text style={styles.optionText}>{item.name}</Text>
                </TouchableOpacity>
              )}
            />
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
      <View style={styles.button1Container}>
        <TouchableOpacity
          style={[
            styles.button1,
            { backgroundColor: "#f0c54e", width: 300, marginBottom: 5 },
          ]}
          onPressIn={openRouteModal}
        >
          <Text style={[styles.button1Text, { fontSize: 20 }]}>
            Change Current Route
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
  infoTextContainer: {
    paddingHorizontal: 20,
    paddingTop: 5,
    paddingBottom: 5,
    flexDirection: "row",
    justifyContent: "space-between", // Align texts to left and right
    alignItems: "center",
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
  statusText: {
    fontSize: 20,
    fontWeight: "bold",
  },
  map: {
    flex: 1,
    width: "100%",
    height: "50%",
  },
  button1Container: {
    paddingTop: 10,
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
  logoutButton: {
    backgroundColor: "red",
    borderRadius: 5,
    padding: 10,
    alignItems: "center",
  },
  logoutButtonText: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "bold",
  },
});

export default UserPassengerHomeScreen;
