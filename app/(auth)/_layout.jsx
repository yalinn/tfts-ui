export const unstable_settings = {
  initialRouteName: "(root)",
};

import { Redirect, Slot } from "expo-router";

import { useAuth } from "@/contexts/AuthContext";
import { Text } from "react-native";
import { LocationProvider } from "@/contexts/Location";

export default function AppLayout() {
  const { user, loading } = useAuth();

  // You can keep the splash screen open, or render a loading screen like we do here.
  // ** BURASI DEĞİŞECEK
  if (loading) {
    return <Text>Loading...</Text>;
  }

  if (!user || !user.userType) {
    return <Redirect href="/login" />;
  }

  return (
    <LocationProvider>
      <Slot />
    </LocationProvider>
  );
}
