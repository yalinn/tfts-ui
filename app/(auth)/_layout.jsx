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

  // Only require authentication within the (app) group's layout as users
  // need to be able to access the (auth) group and sign in again.
  if (!user || !user.userType && user.userType !== "") {
    console.log("User not authenticated");
    console.log({ user })
    // On web, static rendering will stop here as the user is not authenticated
    // in the headless Node process that the pages are rendered in.
    return <Redirect href="/login" />;
  }

  return (
    <LocationProvider>
      <Slot />
    </LocationProvider>
  );
}
