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
import { useAuth } from "../AuthContext";

// ** Defaults
const defaultProvider: SocketCtxValuesType = {
  isInitialized: false,
  setIsInitialized: () => null,
  loading: true,
  setLoading: () => null,
  isConnected: false,
  busList: [],
};

const SocketContext = createContext(defaultProvider);

type Props = {
  children: ReactNode;
};

const SocketProvider = ({ children }: Props) => {
  // ** States
  const [loading, setLoading] = useState<boolean>(defaultProvider.loading);
  const [isInitialized, setIsInitialized] = useState<boolean>(
    defaultProvider.isInitialized
  );
  const [isConnected, setIsConnected] = useState(socket.connected);
  const [busList, setBusList] = useState([]);
  const { user } = useAuth();

  function onBusMessage(message) {
    setBusList((busList) => [
      ...busList.filter((event) => event.driverId !== message.driverId),
      message,
    ]);
  }
  function onConnect() {
    console.log("socket connected");
    setIsConnected(true);
  }

  function onDisconnect() {
    console.log("socket disconnected");
    setIsConnected(false);
  }
  useEffect(() => {
    socket.connect();
    socket.emit("hello", { type: user.userType || "user" });

    socket.on("hereIam", onBusMessage);
    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    /* const inr = setInterval(() => {
      socket.emit("whereUat");
    }, 1000); */

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("hereIam");
      /* clearInterval(inr); */
    };
  }, []);

  const values = {
    loading,
    setLoading,
    isInitialized,
    setIsInitialized,
    isConnected,
    busList,
  };

  return (
    <SocketContext.Provider value={values}>{children}</SocketContext.Provider>
  );
};

const useSocket = () => useContext(SocketContext);
export { SocketContext, SocketProvider, useSocket };
