export const unstable_settings = {
  initialRouteName: "(root)",
};

import { Redirect, Slot } from "expo-router";
import { Text } from "react-native";
import { useAuth } from "@/contexts/AuthContext";
import { LocationProvider } from "@/contexts/Location";
import { SocketProvider } from "@/contexts/SocketContext";

export default function AppLayout() {
  const { user, loading } = useAuth();

  if (loading) {
    return <Text>Loading...</Text>;
  }

  if (!user || (!user.userType && user.userType !== "")) {
    return <Redirect href="/login" />;
  }

  return (
    <LocationProvider>
      <SocketProvider>
        <Slot />
      </SocketProvider>
    </LocationProvider>
  );
}
