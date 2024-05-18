import { useLocation } from "@/contexts/Location";
import { useSocket } from "@/contexts/SocketContext";
import MapView, { PROVIDER_GOOGLE, Marker,Circle } from "react-native-maps";
import { StyleSheet } from "react-native";
import { useEffect, useState } from "react";
import busIcon from "@/assets/busicon.png";
import userIcon from "@/assets/usericon.png";
import { socket } from "@/contexts/SocketContext/socket";
import { useAuth } from "@/contexts/AuthContext";

export default function AppMap() {
  const { location } = useLocation();
  const { user } = useAuth();
  const [busList, setBusList] = useState([]);
  function onBusMessage(message) {
    setBusList((busList) => [
      ...busList.filter((event) => event.driverId !== message.driverId),
      message,
    ]);
  }
  useEffect(() => {
    socket.on("bus_location", onBusMessage);
    return () => {
      socket.off("bus_location");
    };
  }, []);
  useEffect(() => {
    if (user?.userType === "driver" && location) {
      socket.emit("location", {
        routeId: `1`,
        location,
      });
    }
  }, [user, location]);
  
  const [region, setRegion] = useState({
    latitude: 39.92113,
    longitude: 32.85399,
    latitudeDelta: 0.01, 
    longitudeDelta: 0.01, 
  });

  // Region Updater
  useEffect(() => {
    if (location) {
      console.log('Accuracy:', location.accuracy);
      setRegion({
        latitude: location.latitude,
        longitude: location.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
    }
  }, [location]);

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
        <>
        <Marker
          coordinate={{
            latitude: location.latitude,
            longitude: location.longitude,
          }}
          title="Your Location"
          // description="Here you are"
        />
        <Circle
            center={{
              latitude: location.latitude,
              longitude: location.longitude,
            }}
            radius={typeof location.accuracy === 'number' ? location.accuracy * 1 : 1000}
            strokeColor="#0091ff" 
            fillColor="rgba(0, 255, 255, 0.15)" 
          />
        </>
        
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
