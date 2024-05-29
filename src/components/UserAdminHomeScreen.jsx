import { socket } from "@/contexts/SocketContext/socket";
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Pressable,
  FlatList,
  TextInput,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { getItem } from "@/utils/AsyncStorage";
import MapView, { PROVIDER_GOOGLE, Marker } from "react-native-maps";
import * as Location from "expo-location";
import { useAuth } from "@/contexts/AuthContext";
import { Link, useRouter } from "expo-router";
import busIcon from "../assets/busicon.png";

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
  // ... other notifications
];

async function fetchNotifications() {
  try {
    return await fetch("https://tfts.yalin.app/reports", {
      headers: { "Content-Type": "application/json" },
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

async function fetchUsers() {
  const token = await getItem("token");
  try {
    const response = await fetch("https://tfts.yalin.app/users", {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const users = await response.json();
    console.log("Fetched users:", users); // Debug information
    return users;
  } catch (error) {
    console.log("An error occurred while fetching the users.", error);
    return [];
  }
}

async function setUserType(userId, userType) {
  const token = await getItem("token");
  try {
    const response = await fetch(`https://tfts.yalin.app/users/${userId}/userType`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ userType }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const updatedUser = await response.json();
    return updatedUser;
  } catch (error) {
    console.error("An error occurred while setting the user type.", error);
    return null;
  }
}

const UserAdminHomeScreen = () => {
  const [notifications, setNotifications] = useState([]);
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedRole, setSelectedRole] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const { logout } = useAuth();
  const [isPopUpVisible, setIsPopUpVisible] = useState(false);
  const [fooEvents, setFooEvents] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [region, setRegion] = useState(null);
  const [markerCoordinates, setMarkerCoordinates] = useState(null);
  const [isRoleManagementExpanded, setIsRoleManagementExpanded] = useState(false);

  useEffect(() => {
    fetchNotifications().then(setNotifications);
    fetchUsers()
      .then((fetchedUsers) => {
        setUsers(fetchedUsers);
        setFilteredUsers(fetchedUsers);
      })
      .catch((error) => console.error("Failed to fetch users:", error));
  }, []);

  useEffect(() => {
    socket.connect();
    socket.emit("hello", { type: "passenger" });
    socket.on("hello", () => {
      console.log("hello");
    });
    function onFooEvent(value) {
      setFooEvents((fooEvents) => [
        ...fooEvents.filter((event) => event.driverId !== value.driverId),
        value,
      ]);
    }
    const inr = setInterval(() => {
      socket.emit("whereUat");
    }, 1000);
    socket.on("hereIam", onFooEvent);

    return () => {
      socket.off("hereIam", onFooEvent);
      clearInterval(inr);
    };
  }, [fooEvents]);

  const handlePress = (e) => {
    setMarkerCoordinates(e.nativeEvent.coordinate);
  };

  const getUserCurrentLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === "granted") {
        const location = await Location.getCurrentPositionAsync({
          enableHighAccuracy: true,
        });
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
      }
    } catch (error) {
      console.error("Error fetching location: ", error);
    }
  };

  useEffect(() => {
    getUserCurrentLocation();
  }, []);

  const handleChangeUserType = async () => {
    if (selectedUser && selectedRole) {
      await setUserType(selectedUser, selectedRole);
      fetchUsers().then(setUsers);
    } else {
      console.warn("No user or role selected");
    }
    setIsRoleManagementExpanded(false); // close the role management section
  };

  const toggleRoleManagement = () => {
    setIsRoleManagementExpanded(!isRoleManagementExpanded);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query === "") {
      setFilteredUsers(users);
    } else {
      const filtered = users
        .filter((user) =>
          user.username.toLowerCase().includes(query.toLowerCase())
        )
        .sort((a, b) => {
          const aIndex = a.username.toLowerCase().indexOf(query.toLowerCase());
          const bIndex = b.username.toLowerCase().indexOf(query.toLowerCase());
          return aIndex - bIndex;
        });
      setFilteredUsers(filtered);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.notificationContainer}>
        <FlatList
          horizontal
          data={notifications}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() =>
                navigation.navigate("SelectedRouteScreen", { routeId: item.id })
              }
            >
              <View style={styles.notificationItem}>
                <Text style={styles.notificationText}>
                  {item.type.charAt(0).toUpperCase() + item.type.slice(1)}: In{" "}
                  {item.route.charAt(0).toUpperCase() + item.route.slice(1)}{" "}
                  Route{" "}
                  {getTimePassed(new Date(item.created_at).getTime())}
                </Text>
              </View>
            </TouchableOpacity>
          )}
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
          region={region}
          onPress={handlePress}
        >
          {userLocation && (
            <Marker
              coordinate={userLocation}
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
              description="Experimental marker"
            >
              <Text>Location</Text>
            </Marker>
          )}
        </MapView>
      </View>

      <Modal
        animationType="fade"
        transparent={true}
        visible={isPopUpVisible}
        onRequestClose={() => setIsPopUpVisible(false)}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <TouchableOpacity onPress={() => setIsPopUpVisible(false)}>
              <Text style={styles.closeText}>X</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={logout}>
              <Text style={styles.optionText}>Logout</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      {!isRoleManagementExpanded && (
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
      )}
      <View style={styles.userEditorContainer}>
  <View style={styles.headerContainer}>
    <Text style={styles.headerText}>User Role Management</Text>
    <TouchableOpacity
      onPress={() => {
        if (isRoleManagementExpanded) {
          handleChangeUserType();
        }
        toggleRoleManagement();
      }}
      style={styles.changeRoleButton}
    >
      <Text style={styles.changeRoleButtonText}>
        {isRoleManagementExpanded ? "Save & Close" : "Open Roles Menu"}
      </Text>
    </TouchableOpacity>
  </View>
  {isRoleManagementExpanded && (
    <>
      <TextInput
        style={styles.searchInput}
        placeholder="Search users"
        value={searchQuery}
        onChangeText={handleSearch}
      />
      <FlatList
        data={filteredUsers}
        renderItem={({ item }) => (
          <View style={styles.userItem}>
            <Text style={styles.userText}>{item.username}</Text>
            <Picker
              selectedValue={
                selectedUser === item.id ? selectedRole : item.userType
              }
              style={styles.picker}
              onValueChange={(itemValue) => {
                setSelectedUser(item.id);
                setSelectedRole(itemValue);
              }}
            >
              <Picker.Item label="Passenger" value="passenger" />
              <Picker.Item label="Driver" value="driver" />
              <Picker.Item label="Admin" value="admin" />
            </Picker>
          </View>
        )}
        keyExtractor={(item) => item.id}
      />
    </>
  )}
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
    marginTop: 5,
    padding: 5,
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
    maxHeight: 50,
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
  userEditorContainer: {
    marginTop: 0,
    padding: 10,
    backgroundColor: "#f0c54e",
  },
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerText: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  userItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 1,
    borderBottomWidth: 1,
    borderBottomColor: "#000000",
  },
  userText: {
    fontSize: 16,
  },
  picker: {
    width: 150,
    zIndex: 10,
  },
  changeRoleButton: {
    backgroundColor: "#333333",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
    marginTop: 0,
    width: 150,
  },
  changeRoleButtonText: {
    color: "#f0c54e",
    fontSize: 16,
  },
  saveButton: {
    backgroundColor: "#333333",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
    marginTop: 10,
    width: 150,
  },
  saveButtonText: {
    color: "#f0c54e",
    fontSize: 18,
  },
  searchInput: {
    backgroundColor: "#fff",
    borderRadius: 5,
    padding: 10,
    marginVertical: 10,
  },
});

export default UserAdminHomeScreen;
