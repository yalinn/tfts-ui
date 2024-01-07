// ** React Imports
import {
  createContext,
  useEffect,
  useState,
  ReactNode,
  useContext,
} from "react";
import { socket } from "./socket";

// ** Types
import { SocketCtxValuesType } from "./types";

// ** Defaults
const defaultProvider: SocketCtxValuesType = {
  location: null,
  setLocation: () => null,
  permissionGranted: true,
  setPermissionGranted: () => null,
  isInitialized: false,
  setIsInitialized: () => null,
  loading: true,
  setLoading: () => null,
  isConnected: false,
  fooEvents: [],
};

const SocketContext = createContext(defaultProvider);

type Props = {
  children: ReactNode;
};

const SocketProvider = ({ children }: Props) => {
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
  const [isConnected, setIsConnected] = useState(socket.connected);
  const [fooEvents, setFooEvents] = useState([]);

  useEffect(() => {
    function onConnect() {
      setIsConnected(true);
    }

    function onDisconnect() {
      setIsConnected(false);
    }

    function onFooEvent(value) {
      setFooEvents((previous) => [...previous, value]);
    }

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("foo", onFooEvent);

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("foo", onFooEvent);
    };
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
    isConnected,
    fooEvents,
  };

  return (
    <SocketContext.Provider value={values}>{children}</SocketContext.Provider>
  );
};

const useLocation = () => useContext(SocketContext);
export { SocketContext, SocketProvider, useLocation };
