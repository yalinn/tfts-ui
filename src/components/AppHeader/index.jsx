import { useAuth } from "@/contexts/AuthContext";
import { useNavigation, useRouter } from "expo-router";
import { useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Modal,
} from "react-native";

export default function AppHeader() {
  const { logout } = useAuth();
  const [isPopUpVisible, setIsPopUpVisible] = useState(false);
  const navigation = useNavigation();
  const router = useRouter();
  const openPopUp = () => {
    setIsPopUpVisible(true);
  };
  const closePopUp = () => {
    setIsPopUpVisible(false);
  };

  return (
    <View style={styles.header}>
      {router.canGoBack() && (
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
      )}
      <View style={styles.logoContainer}>
        <Image
          source={require("@/assets/tftslogo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
      <TouchableOpacity onPressIn={openPopUp} style={styles.popupTrigger}>
        <Image
          source={require("@/assets/usericon.png")}
          style={styles.userIcon}
          resizeMode="contain"
        />
      </TouchableOpacity>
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
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#f0c54e",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 30,
    paddingHorizontal: 15,
    height: 55,
  },
  logoContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  logo: {
    width: 250,
    height: 55,
  },
  backIcon: {
    width: 40,
    height: 40,
  },
  backButton: {
    position: "absolute",
    top: 15,
    left: 10,
    backgroundColor: "#f0c54e",
    borderRadius: 5,
  },
  popupTrigger: {
    position: "absolute",
    top: 0, 
    right: 0,
    backgroundColor: "#f0c54e",
    borderRadius: 5,
    padding: 15,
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
    position: "absolute",
    top: 30,
    right: -20,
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
  optionText: {
    paddingVertical: 8,
    fontSize: 16,
  },
});

