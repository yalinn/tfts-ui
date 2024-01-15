export type ErrCallbackType = (err: { [key: string]: string }) => void;

export type LocationCtxOptions = {
  location: Record<any, any> | null;
  setLocation: (value: Record<any, any>) => void;
  permissionGranted: boolean;
  setPermissionGranted: (value: boolean) => void;
  loading: boolean;
  setLoading: (value: boolean) => void;
  isInitialized: boolean;
  setIsInitialized: (value: boolean) => void;
  getUserCurrentLocation: (errCallback?: ErrCallbackType) => void;
};
