import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native";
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
  const [roads, setRoads] = useState([]);
  const [sortType, setSortType] = useState("");
  const [sortAsc, setSortAsc] = useState(true);
  const navigation = useNavigation();

  useEffect(() => {
    fetchRoutes().then((r) => {
      if (r?.error) {
        logout();
        return;
      }
      setRoads(r || dummyRoutes);
    });
  }, []);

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

  const handleNavigate = (routeId) => {
    console.log('Navigating to RouteDetails with routeId:', routeId);
    navigation.navigate("RouteDetails", { routeId });
  };

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", padding: 10, backgroundColor: "#f0c54e" }}>
        <TouchableOpacity onPressIn={() => { setSortType("type"); setSortAsc(!sortAsc); }}>
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>Type</Text>
        </TouchableOpacity>
        <TouchableOpacity onPressIn={() => { setSortType("date"); setSortAsc(!sortAsc); }}>
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>Shuttles</Text>
        </TouchableOpacity>
        <TouchableOpacity onPressIn={() => { setSortType("route"); setSortAsc(!sortAsc); }}>
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>Route</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={roads}
        renderItem={({ item }) => (
          <View style={{ flexDirection: "row", justifyContent: "space-between", padding: 10 }}>
            <Text style={{ fontSize: 18 }}>{item.name}</Text>
            <Text style={{ fontSize: 18 }}>{item.plates.length}</Text>
            <TouchableOpacity
              style={styles.detailsButton}
              onPress={() => handleNavigate(item.id)}
            >
              <Text style={styles.detailsButtonText}>Details</Text>
            </TouchableOpacity>
          </View>
        )}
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
  detailsButton: {
    backgroundColor: "#f0c54e",
    padding: 10,
    borderRadius: 5,
  },
  detailsButtonText: {
    color: "#333333",
    fontSize: 16,
    fontWeight: "bold",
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
