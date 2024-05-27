import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Button } from "react-native";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigation } from "@react-navigation/native";

import { getItem } from "@/utils/AsyncStorage";

const dummyDrivers = [
  {
    id: "1",
    name: "John Doe",
    license: "06 C 123",
    routes: ["Batikent", "Eryaman", "Çankaya"],
  },
];

async function fetchDrivers() {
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
    console.error("Error fetching drivers:", error);
    return dummyDrivers;
  }
}

const EditDriversScreen = () => {
  const { logout } = useAuth();
  const [drivers, setDrivers] = useState([]);
  useEffect(() => {
    fetchDrivers().then((d) => {
      if (d?.error) {
        logout();
        return;
      }
      setDrivers(d || dummyDrivers);
    });
  }, []);

  const navigation = useNavigation();

  const renderItem = ({ item }) => (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        padding: 10,
      }}
    >
      <Text style={{ fontSize: 18 }}>{item.name}</Text>
      <Text style={{ fontSize: 18 }}>{item.license}</Text>
      <Button
        title="Edit"
        onPressIn={() => navigation.navigate("EditDriverScreen", { driverId: item.id })}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={drivers}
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
});

export default EditDriversScreen;