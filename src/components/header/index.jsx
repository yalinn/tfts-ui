import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Modal,
} from "react-native";
import { useAuth } from "@/context/AuthContext";

const HeaderBar = () => {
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
  map: {
    flex: 1,
    width: "100%",
    height: "50%",
  },
  buttonsContainer: {
    justifyContent: "center",
    flexDirection: "row",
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
});

export default UserAdminHomeScreen;

import Svg, { Path } from "react-native-svg";

export function IconBxsMapPin(props) {
  return (
    <Svg viewBox="0 0 24 24" fill="red" height="1rem" width="1rem" {...props}>
      <Path d="M12 17l1-2V9.858c1.721-.447 3-2 3-3.858 0-2.206-1.794-4-4-4S8 3.794 8 6c0 1.858 1.279 3.411 3 3.858V15l1 2z" />
      <Path d="M16.267 10.563l-.533 1.928C18.325 13.207 20 14.584 20 16c0 1.892-3.285 4-8 4s-8-2.108-8-4c0-1.416 1.675-2.793 4.267-3.51l-.533-1.928C4.197 11.54 2 13.623 2 16c0 3.364 4.393 6 10 6s10-2.636 10-6c0-2.377-2.197-4.46-5.733-5.437z" />
    </Svg>
  );
}
