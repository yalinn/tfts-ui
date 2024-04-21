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

const AdminAllRoutesScreen = () => {
    
  const { logout } = useAuth();
  const [isPopUpVisible, setIsPopUpVisible] = useState(false);

  const [sortType, setSortType] = useState(null);
  const [sortAsc, setSortAsc] = useState(true);

  const openPopUp = () => {
    setIsPopUpVisible(true);
  };

  const closePopUp = () => {
    setIsPopUpVisible(false);
  };


  const navigation = useNavigation();

  const dummyRoutes = [
    {
      id: "1",
      name: "Batikent",
      plates: ["06 C 123", "06 C 124", "06 C 125",],
      stops: [ "lat:,long:", "lat:,long:", "lat:,long:", "lat:,long:", "lat:,long:"],
    },
    {
      id: "2",
      name: "Kizilay",
      plates: ["06 C 126", "06 C 127", "06 C 128",],
      stops: [ "lat:,long:", "lat:,long:", "lat:,long:", "lat:,long:", "lat:,long:"],
    },
    {
      id: "3",
      name: "Balgat",
      plates: ["06 C 129",],
      stops: [ "lat:,long:", "lat:,long:", "lat:,long:", "lat:,long:", "lat:,long:"],
    },
    {
      id: "4",
      name: "Cankaya",
      plates: ["06 C 130", "06 C 131",],
      stops: [ "lat:,long:", "lat:,long:", "lat:,long:", "lat:,long:", "lat:,long:"],
    },
    {
      id: "5",
      name: "Etimesgut",
      plates: ["06 C 132",],
      stops: [ "lat:,long:", "lat:,long:", "lat:,long:", "lat:,long:", "lat:,long:"],
    },
    
  ];

  const sortedRoutes = [...dummyRoutes].sort((a, b) => {
    if (sortType === null) return 0;

    let comparison = 0;
    if (a[sortType] > b[sortType]) {
      comparison = 1;
    } else if (a[sortType] < b[sortType]) {
      comparison = -1;
    }

    return sortAsc ? comparison : -comparison;
  });

  const renderItem = ({ item }) => (
  <View style={{ flexDirection: "row", justifyContent: "space-between", padding: 10 }}>
    <Text style={{ fontSize: 18 }}>{item.name}</Text>
    <Text style={{ fontSize: 18 }}>{item.plates.length}</Text>
    <Button 
      title="Details" 
      onPress={() => navigation.navigate('RoutePage', { routeId: item.id })}
    />
  </View>
);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}style={styles.backButton}>
          <Image
            source={require("@/assets/backIcon.png")}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Image
          source={require("@/assets/TftsLogo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <TouchableOpacity onPress={openPopUp} style={styles.popupTrigger}>
          <View style={styles.iconContainer}>
            <Image
              source={require("@/assets/UserIcon.png")}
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
            setSortType("type");
            setSortAsc(!sortAsc);
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>Type</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            setSortType("date");
            setSortAsc(!sortAsc);
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>Time</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            setSortType("route");
            setSortAsc(!sortAsc);
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>Route</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={sortedNotifications}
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
      alignItems: 'center',
      justifyContent: 'flex',
      backgroundColor: '#333333',
    },
    header: {
      backgroundColor: '#f0c54e',
      alignItems: 'center',
      fontSize: 24,
      fontWeight: 'bold',
      marginBottom: 20,
      paddingVertical: 10,
    },
    logo: {
      width: 250,
      height: 50,
    },
  });
  
  export default AdminAllRoutesScreen;