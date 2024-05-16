import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Modal,
  FlatList,
  Button,
} from "react-native";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigation } from "@react-navigation/native";

import { getItem } from "@/utils/AsyncStorage";

const dummyRoutes = [
  {
    id: "1",
    name: "Batikent",
    plates: ["06 C 123", "06 C 124", "06 C 125"],
    paths: ["path1", "path2", "path3", "path4", "path5"],
    stops: [
      "name:,lat:,long:",
      "name:,lat:,long:",
      "name:,lat:,long:",
      "name:,lat:,long:",
      "name:,lat:,long:",
    ],
  },
  {
    id: "2",
    name: "Kizilay",
    plates: ["06 C 126", "06 C 127", "06 C 128"],
    stops: [
      "lat:,long:",
      "lat:,long:",
      "lat:,long:",
      "lat:,long:",
      "lat:,long:",
    ],
  },
  {
    id: "3",
    name: "Balgat",
    plates: ["06 C 129"],
    stops: [
      "lat:,long:",
      "lat:,long:",
      "lat:,long:",
      "lat:,long:",
      "lat:,long:",
    ],
  },
  {
    id: "4",
    name: "Cankaya",
    plates: ["06 C 130", "06 C 131"],
    stops: [
      "lat:,long:",
      "lat:,long:",
      "lat:,long:",
      "lat:,long:",
      "lat:,long:",
    ],
  },
  {
    id: "5",
    name: "Etimesgut",
    plates: ["06 C 132"],
    stops: [
      "lat:,long:",
      "lat:,long:",
      "lat:,long:",
      "lat:,long:",
      "lat:,long:",
    ],
  },
];

async function fetchRoutes() {
  const token = await getItem("token");
  try {
    return await fetch("https://tfts.yalin.app/roads", {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }).then((response) => {
      return response.json();
    });
  } catch (error) {
    console.error("Error fetching roads:", error);
    return dummyRoutes;
  }
}

const AdminAllRoutesScreen = () => {
  const { logout } = useAuth();
  const [isPopUpVisible, setIsPopUpVisible] = useState(false);
  const [roads, setRoads] = useState([]);
  const [sortType, setSortType] = useState("");
  const [sortAsc, setSortAsc] = useState(true);
  useEffect(() => {
    fetchRoutes().then((r) => {
      if (r?.error) {
        logout();
        return;
      }
      setRoads(r || dummyRoutes);
    });
  }, []);
  const openPopUp = () => {
    setIsPopUpVisible(true);
  };

  const closePopUp = () => {
    setIsPopUpVisible(false);
  };

  const navigation = useNavigation();
  useEffect(() => {
    setRoads((roads) =>
      roads.sort((a, b) => {
        if (sortType === "") return 0;

        let comparison = 0;
        if (a[sortType] > b[sortType]) {
          comparison = 1;
        } else if (a[sortType] < b[sortType]) {
          comparison = -1;
        }

        return sortAsc ? comparison : -comparison;
      })
    );
  }, [sortType, sortAsc, roads]);

  const renderItem = ({ item }) => (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        padding: 10,
      }}
    >
      <Text style={{ fontSize: 18 }}>{item.name}</Text>
      <Text style={{ fontSize: 18 }}>{item.plates.length}</Text>
      <Button
        title="Details"
        onPressIn={() => navigation.navigate("RoutePage", { routeId: item.id })}
      />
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
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          padding: 10,
          backgroundColor: "#f0c54e",
        }}
      >
        <TouchableOpacity
          onPressIn={() => {
            setSortType("type");
            setSortAsc(!sortAsc);
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>Type</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPressIn={() => {
            setSortType("date");
            setSortAsc(!sortAsc);
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>Time</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPressIn={() => {
            setSortType("route");
            setSortAsc(!sortAsc);
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>Route</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={roads}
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

export default AdminAllRoutesScreen;
