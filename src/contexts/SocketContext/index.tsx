// ** React Imports
import {
  createContext,
  useEffect,
  useState,
  ReactNode,
  useContext,
} from "react";
// ** Types
import { SocketCtxValuesType } from "./types";
import { Socket, io } from "socket.io-client";
import { getItem } from "@/utils/AsyncStorage";
import { SOCKET_URL } from "@/utils/constants";

// ** Defaults
const defaultProvider: SocketCtxValuesType = {
  socket: null,
  loading: true,
  isInitialized: false,
  isConnected: false,
  namespace: null,
  room: null,
  setNamespace: () => {},
  setRoom: () => {},
};

const SocketContext = createContext(defaultProvider);

type Props = {
  children: ReactNode;
};

const SocketProvider = ({ children }: Props) => {
  // ** States
  const [socket, setSocket] = useState<Socket | null>(defaultProvider.socket);
  const [loading, setLoading] = useState<boolean>(defaultProvider.loading);
  const [isInitialized, setIsInitialized] = useState<boolean>(
    defaultProvider.isInitialized
  );
  const [isConnected, setIsConnected] = useState(socket?.connected || false);
  const [namespace, setNamespace] = useState<string | null>(null);
  const [room, setRoom] = useState<string | null>(null);

  async function initSocket() {
    setIsInitialized(true);
    setLoading(true);
    getItem("token").then((token) => {
      if (!token) {
        setLoading(false);
        return;
      }
      setSocket(
        io(SOCKET_URL, {
          auth: { token },
          autoConnect: false,
        })
      );
      setIsInitialized(true);
      setLoading(false);
    });
  }
  useEffect(() => {
    if (!socket) {
      if (!isInitialized) {
        initSocket();
      } else {
        setLoading(false);
      }
    }
  }, []);
  useEffect(() => {
    if (socket) {
      socket.connect();
      socket.on("connect", onConnect);
      socket.on("disconnect", onDisconnect);
    }
    return () => {
      socket?.disconnect();
      console.log(">> socket disconnected");
    };
  }, [socket]);
  useEffect(() => {
    console.log({ isConnected });
  }, [isConnected]);

  function onConnect() {
    console.log("- socket connected");
    setIsConnected(true);
  }

  function onDisconnect(err: any) {
    console.log({ err });
    setIsConnected(false);
    setSocket(null);
    console.log("- socket disconnected");
  }

  function joinRoom(room: string) {
    socket?.emit("leave", { room });
    socket?.emit("join", { room });
    setRoom(room);
  }

  const values = {
    socket,
    loading,
    isInitialized,
    isConnected,
    namespace,
    room,
    setNamespace,
    setRoom: joinRoom,
  };

  return (
    <SocketContext.Provider value={values}>{children}</SocketContext.Provider>
  );
};

const useSocket = () => useContext(SocketContext);
export { SocketContext, SocketProvider, useSocket };
