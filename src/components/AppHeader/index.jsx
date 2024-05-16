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
  );
}

const styles = StyleSheet.create({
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
