// ** React Imports
import {
  createContext,
  useEffect,
  useState,
  ReactNode,
  useContext,
} from "react";
import * as Location from "expo-location"; // Updated import for expo-location import for expo-location

// ** Types
import { LocationCtxOptions } from "./types";
import { PermissionsAndroid, Platform } from "react-native";

// ** Defaults
const defaultProvider: LocationCtxOptions = {
  location: null,
  setLocation: () => null,
  permissionGranted: true,
  setPermissionGranted: () => null,
  isInitialized: false,
  setIsInitialized: () => null,
  loading: true,
  setLoading: () => null,
  getUserCurrentLocation: () => null,
};

const LocationContext = createContext(defaultProvider);

type Props = {
  children: ReactNode;
};

const LocationProvider = ({ children }: Props) => {
  // ** States
  const [loading, setLoading] = useState<boolean>(defaultProvider.loading);
  const [location, setLocation] = useState<Record<any, any> | null>(
    defaultProvider.location
  );
  const [permissionGranted, setPermissionGranted] = useState<boolean>(
    defaultProvider.permissionGranted
  );
  const [isInitialized, setIsInitialized] = useState<boolean>(
    defaultProvider.isInitialized
  );

  const requestLocationPermission = async () => {
    if (Platform.OS === "android") {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: "Geolocation Permission",
            message: "Can we access your location?",
            buttonNeutral: "Ask Me Later",
            buttonNegative: "Cancel",
            buttonPositive: "OK",
          }
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          console.log("You can use Geolocation");
          return true;
        } else {
          console.log("You cannot use Geolocation");
          return false;
        }
      } catch (err) {
        //const loc = await getUserCurrentLocation();

        return false;
      }
    }
    return true; // Non Android
  };

  const getUserCurrentLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === "granted") {
        const location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });
        const { latitude, longitude } = location.coords;
        setLocation({ latitude, longitude, accuracy: location.coords.accuracy});
      } else {
        console.error("Permission to access location was denied");
        // Handle denial of location permission here
      }
    } catch (error) {
      console.error("Error fetching location: ", error);
      await requestLocationPermission();
    }
  };

  useEffect(() => {
    getUserCurrentLocation();
  }, []);

  const values = {
    loading,
    setLoading,
    location,
    setLocation,
    permissionGranted,
    setPermissionGranted,
    isInitialized,
    setIsInitialized,
    getUserCurrentLocation
  };

  return (
    <LocationContext.Provider value={values}>
      {children}
    </LocationContext.Provider>
  );
};

const useLocation = () => useContext(LocationContext);
export { LocationContext, LocationProvider, useLocation };
