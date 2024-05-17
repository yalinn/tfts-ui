import { Socket } from "socket.io-client";

export type ErrCallbackType = (err: { [key: string]: string }) => void;

export type SocketCtxValuesType = {
  socket: Socket | null;
  loading: boolean;
  isInitialized: boolean;
  isConnected: boolean;
  namespace: string | null;
  room: string | null;
  setNamespace: (value: string) => void;
  setRoom: (value: string) => void;
};
