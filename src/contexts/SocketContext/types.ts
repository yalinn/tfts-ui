export type ErrCallbackType = (err: { [key: string]: string }) => void;

export type SocketCtxValuesType = {
  loading: boolean;
  setLoading: (value: boolean) => void;
  isInitialized: boolean;
  setIsInitialized: (value: boolean) => void;
  isConnected: boolean;
  busList: any[];
};
