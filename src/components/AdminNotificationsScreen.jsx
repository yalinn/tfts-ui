import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Modal,
  FlatList,
} from "react-native";
import { useAuth } from "@/context/AuthContext";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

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
  const token = await AsyncStorage.getItem("token");
  try {
    return await fetch("https://tfts.yalin.app/reports", {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }).then((response) => {
      return response.json();
    });
  } catch (error) {
    console.error("Error fetching notifications:", error);
    return dummyNotifications;
  }
}

const AdminNotificationsScreen = () => {
  const { logout } = useAuth();
  const [isPopUpVisible, setIsPopUpVisible] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [sortType, setSortType] = useState("");
  const [sortAsc, setSortAsc] = useState(true);

  const openPopUp = () => {
    setIsPopUpVisible(true);
  };

  useEffect(() => {
    fetchNotifications().then((notifications) => {
      setNotifications(notifications);
    });
  }, []);

  useEffect(() => {
    fetchNotifications().then(setNotifications);
  }, []);

  useEffect(() => {
    if (sortType) {
      const count = notifications.filter(
        (report) => report.type === sortType
      ).length;
      setReportCount(count);
    }
  }, [sortType, notifications]);

  const closePopUp = () => {
    setIsPopUpVisible(false);
  };

  const navigation = useNavigation();

  useEffect(() => {
    setNotifications((notifications) =>
      notifications.sort((a, b) => {
        if (sortType === "") return 0;

        let comparison = 0;
        if (a[sortType] > b[sortType]) {
          comparison = 1;
        } else if (a[sortType] < b[sortType]) {
          comparison = -1;
        }

        return sortAsc ? comparison : comparison * -1;
      })
    );
  }, [sortType, sortAsc]);
  /* const sortedNotifications = [...notifications].sort((a, b) => {
    if (sortType === "") return 0;

    let comparison = 0;
    if (a[sortType] > b[sortType]) {
      comparison = 1;
    } else if (a[sortType] < b[sortType]) {
      comparison = -1;
    }

    return sortAsc ? comparison : comparison * -1;
  }); */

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

  const renderItem = ({ item }) => (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        padding: 10,
      }}
    >
      <Text style={{ fontSize: 18 }}>{item.route}</Text>
      <Text style={{ fontSize: 18 }}>
        {getTimePassed(new Date(item.created_at).getTime())}
      </Text>
      <Text style={{ fontSize: 18 }}>{item.type}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPressIn={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Image
            source={require("@/assets/backicon.png")}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Image
          source={require("@/assets/tftslogo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <TouchableOpacity onPress={openPopUp} style={styles.popupTrigger}>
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
              <TouchableOpacity onPress={closePopUp}>
                <Text style={styles.closeText}>X</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  /*Settings Logic */
                }}
              >
                <Text style={styles.optionText}>Settings</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={logout}>
                <Text style={styles.optionText}>Logout</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          padding: 10,
          backgroundColor: "#f0c54e",
        }}
      >
        <TouchableOpacity
          onPress={() => {
            setSortType("route");
            setSortAsc(!sortAsc);
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>Route</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            setSortType("created_at");
            setSortAsc(!sortAsc);
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>Time</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            setSortType("type");
            setSortAsc(!sortAsc);
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>Type</Text>
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: "bold" }}>
          {notifications.length}
        </Text>
      </View>
      <FlatList
        data={notifications}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ backgroundColor: "#d7a948" }}
      />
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
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: 24,
    paddingVertical: 10,
  },
  logo: {
    width: 250,
    height: 50,
  },
  backIcon: {
    position: "absolute",
    top: 25,
    left: 20,
    width: 40,
    height: 40,
  },
  backButton: {
    position: "absolute",
    top: 5,
    left: 10,
    backgroundColor: "#f0c54e",
    borderRadius: 5,
  },
  popupTrigger: {
    position: "absolute",
    top: 15,
    right: 0,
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
});

export default AdminNotificationsScreen;
