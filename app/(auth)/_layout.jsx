export const unstable_settings = {
  initialRouteName: "(root)",
};

import { Redirect, Slot } from "expo-router";

import { useAuth } from "@/contexts/AuthContext";
import { Text } from "react-native";
import { LocationProvider } from "@/contexts/Location";

export default function AppLayout() {
  const { user, loading } = useAuth();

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
