import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigation } from "@react-navigation/native";
import { getItem } from "@/utils/AsyncStorage";

const dummyRoutes = [];

async function fetchRoutes() {
  const token = await getItem("token");
  try {
    const response = await fetch("https://tfts.yalin.app/roads", {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    return await response.json();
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
    if (sortType) {
      setRoads((roads) =>
        [...roads].sort((a, b) => {
          let comparison = 0;
          if (sortType === "plates") {
            comparison = a[sortType].length > b[sortType].length ? 1 : -1;
          } else {
            comparison = a[sortType] > b[sortType] ? 1 : -1;
          }
          return sortAsc ? comparison : -comparison;
        })
      );
    }
  }, [sortType, sortAsc]);

  const handleNavigate = (routeId) => {
    console.log('Navigating to RouteDetails with routeId:', routeId);
    navigation.navigate("RouteDetails", { routeId });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => { setSortType("name"); setSortAsc(!sortAsc); }}>
          <Text style={styles.headerText}>Name</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => { setSortType("plates"); setSortAsc(!sortAsc); }}>
          <Text style={styles.headerText}>Shuttle No.</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.headerText}>More</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={roads}
        renderItem={({ item }) => (
          <View style={styles.routeItem}>
            <Text style={styles.routeText}>{item.name}</Text>
            <Text style={styles.routeText}>{item.plates.length}</Text>
            <TouchableOpacity
              style={styles.detailsButton}
              onPress={() => handleNavigate(item.id)}
            >
              <Text style={styles.detailsButtonText}>Details</Text>
            </TouchableOpacity>
          </View>
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
      />
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.footerButton}
          onPress={() => navigation.navigate("EditRoutes")}
        >
          <Text style={styles.footerButtonText}>Edit Routes</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.footerButton}
          onPress={() => navigation.navigate("EditDrivers")}
        >
          <Text style={styles.footerButtonText}>Edit Drivers</Text>
        </TouchableOpacity>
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
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    backgroundColor: "#f0c54e",
  },
  headerText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  routeItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
  },
  routeText: {
    fontSize: 18,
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
  listContent: {
    backgroundColor: "#d7a948",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 10,
    backgroundColor: "#333333",
  },
  footerButton: {
    backgroundColor: "#f0c54e",
    padding: 15,
    borderRadius: 5,
    width: "45%",
  },
  footerButtonText: {
    color: "#333333",
    fontSize: 18,
    fontWeight: "bold",
    alignSelf: "center",
  },
});

export default AdminAllRoutesScreen;
