import { useLocation } from "@/contexts/Location";
import { useSocket } from "@/contexts/SocketContext";
import MapView, { PROVIDER_GOOGLE, Marker, Circle } from "react-native-maps";
import { StyleSheet } from "react-native";
import { useEffect, useState } from "react";
import busIcon from "@/assets/busicon.png";
import userIcon from "@/assets/usericon.png";
import { useAuth } from "@/contexts/AuthContext";

export default function AppMap() {
  const { location } = useLocation();
  const { user } = useAuth();
  const [busList, setBusList] = useState([]);
  const { socket } = useSocket();
  const [region, setRegion] = useState({
    latitude: 39.92113,
    longitude: 32.85399,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  });

  function onBusMessage(message) {
    console.log({ "Bus message": message });
    setBusList((busList) => [
      ...busList.filter((event) => event.driverId !== message.driverId),
      message,
    ]);
  }

  useEffect(() => {
    if (!!socket) {
      socket.on("bus_location", onBusMessage);
      socket.on("join_route", (data) => {
        console.log("Joining route", data);
      });
    }
    return () => {
      if (!!socket) socket.off("bus_location");
    };
  }, [socket]);

  useEffect(() => {
    console.log({ location });
    let driverInterval;
    if (!!socket && user?.userType === "driver" && location) {
      driverInterval = setInterval(() => {
        console.log("Emitting location");
        socket?.emit("location", {
          routeId: `1`,
          location,
        });
      }, 5000);
    }
    return () => {
      if (driverInterval) {
        console.log("Clearing driver interval");
        clearInterval(driverInterval);
      }
    };
  }, [user, location]);

  // Region Updater
  useEffect(() => {
    if (location) {
      console.log("Accuracy:", location.accuracy);
      setRegion({
        latitude: location.latitude,
        longitude: location.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
    }
  }, [location]);

  if (!socket) {
    return (
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={{
          latitude: location?.latitude || 39.92113,
          longitude: location?.longitude || 32.85399,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      />
    );
  }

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
            image={user?.userType === "driver" ? busIcon : undefined}
          />
          <Circle
            center={{
              latitude: location.latitude,
              longitude: location.longitude,
            }}
            radius={
              typeof location.accuracy === "number"
                ? location.accuracy * 1
                : 50
            }
            strokeColor="#0091ff"
            fillColor="rgba(0, 255, 255, 0.15)"
          />
        </>
      )}
      {busList
        .filter((bus) => bus.location)
        .map((bus, i) => (
          <Marker
            key={`bus ${i}`}
            coordinate={bus.location}
            title={"Driver: " + bus.driver}
            description={bus.driver}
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
