import React from "react";
import { View, Text, StyleSheet } from "react-native";

const EditRoutesScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Edit Routes Screen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#333333",
  },
  text: {
    color: "#f0c54e",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default EditRoutesScreen;
