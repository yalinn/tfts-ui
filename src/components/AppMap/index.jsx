import { useLocation } from "@/contexts/Location";
import { useSocket } from "@/contexts/SocketContext";
import MapView, { PROVIDER_GOOGLE, Marker } from "react-native-maps";
import { StyleSheet } from "react-native";
import { useState } from "react";
import busIcon from "@/assets/busicon.png";
import userIcon from "@/assets/usericon.png";

export default function AppMap() {
  const { location } = useLocation();
  const { busList } = useSocket();
  const [region, setRegion] = useState(null);
  return (
    <MapView
      provider={PROVIDER_GOOGLE}
      style={styles.map}
      initialRegion={{
        latitude: 39.92113,
        longitude: 32.85399,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }}
      region={region} // Set the region to focus on user's location
    >
      {location && (
        <Marker
          coordinate={{
            latitude: location.latitude,
            longitude: location.longitude,
          }}
          title="Your Location"
          description="Here you are"
        />
      )}
      {busList
        .filter((bus) => bus.location)
        .map((bus) => (
          <Marker
            key={bus.driverId}
            coordinate={bus.location}
            title={"Driver: " + bus.driverId}
            description={bus.driverId}
            image={busIcon}
          />
        ))}
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
    width: "100%",
    height: "50%",
  },
});
