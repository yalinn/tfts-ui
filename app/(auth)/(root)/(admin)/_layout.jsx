export const unstable_settings = {
  initialRouteName: "(admin)",
};

import { Redirect, Slot } from "expo-router";
import { Text } from "react-native";

import { useAuth } from "@/contexts/AuthContext";
import { LocationProvider } from "@/contexts/Location";
import { SocketProvider } from "@/contexts/SocketContext";

export default function AppLayout() {
  const { user, loading } = useAuth();
  // ** BURASI DEĞİŞECEK
  if (loading) {
    return <Text>Loading...</Text>;
  }
  if (user && user.userType && user.userType === "admin") {
    return <Slot />;
  }
}
