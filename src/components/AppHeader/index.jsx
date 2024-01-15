import { useAuth } from "@/contexts/AuthContext";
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

  const openPopUp = () => {
    setIsPopUpVisible(true);
  };

  const closePopUp = () => {
    setIsPopUpVisible(false);
  };

  return (
    <View style={styles.header}>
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
  );
}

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
});
