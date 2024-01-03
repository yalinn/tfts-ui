// ** React Imports
import {
  createContext,
  useEffect,
  useState,
  ReactNode,
  useContext,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
const storeData = async (key: string, value: string | null) => {
  try {
    await AsyncStorage.setItem(key, value);
  } catch (e) {
    // saving error
    console.log({ e });
  }
};
const storeObjectData = async (key: string, value: Record<any, any> | null) => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
  } catch (e) {
    // saving error
    console.log({ e });
  }
};
const getData = async (key: string) => {
  try {
    const value = await AsyncStorage.getItem(key);
    if (value !== null) {
      // value previously stored
      console.log({ value });
      return value;
    }
  } catch (e) {
    // error reading value
    console.log({ e });
  }
};
const getObjectData = async (key: string) => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (e) {
    // error reading value
    console.log({ e });
  }
};
// ** Types
import {
  AuthValuesType,
  RegisterParams,
  LoginParams,
  ErrCallbackType,
  UserDataType,
} from "./types";

// ** Defaults
const defaultProvider: AuthValuesType = {
  user: null,
  loading: true,
  setUser: () => null,
  setLoading: () => Boolean,
  isInitialized: false,
  login: () => Promise.resolve(),
  logout: () => Promise.resolve(),
  setIsInitialized: () => Boolean,
  //register: () => Promise.resolve(),
};

const AuthContext = createContext(defaultProvider);

type Props = {
  children: ReactNode;
};

const AuthProvider = ({ children }: Props) => {
  // ** States
  const [user, setUser] = useState<UserDataType | null>(defaultProvider.user);
  const [loading, setLoading] = useState<boolean>(defaultProvider.loading);
  const [isInitialized, setIsInitialized] = useState<boolean>(
    defaultProvider.isInitialized
  );
  const initAuth = async (): Promise<void> => {
    setIsInitialized(true);
    setLoading(true);
    getUser()
      .then((data) => {
        setLoading(false);
        setUser({ ...data });
      })
      .catch(() => {
        storeData("userData", null);
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("accessToken");
        setUser(null);
        setLoading(false);
      });
  };
  useEffect(() => {
    if (user) {
      storeObjectData("userData", user);
    } else {
      if (!isInitialized) {
        initAuth();
        console.log({ isInitialized });
      } else {
        setLoading(false);
        console.log({ isInitialized });
      }
    }
  }, []);

  const handleLogin = (
    params: LoginParams,
    errorCallback?: ErrCallbackType
  ) => {
    postUser({ username: params.email, password: params.password })
      .then(async (res) => {
        if (res) setUser({ ...res });
        else throw new Error("Invalid credentials");
      })
      .catch((err) => {
        if (errorCallback) errorCallback(err);
      });
  };

  const handleLogout = () => {
    setUser(null);
    setIsInitialized(false);
    window.localStorage.removeItem("userData");
    window.localStorage.removeItem("accessToken");
  };
  /* 
  const handleRegister = (
    params: RegisterParams,
    errorCallback?: ErrCallbackType
  ) => {
    createUser(params)
      .then((res) => {
        if (res.error) {
          if (errorCallback) errorCallback(res.error);
        } else {
          handleLogin(
            { email: params.email, password: params.password },
            errorCallback
          );
        }
      })
      .catch((err: { [key: string]: string }) =>
        errorCallback ? errorCallback(err) : null
      );
  }; 
  */

  const values = {
    user,
    loading,
    setUser,
    setLoading,
    isInitialized,
    setIsInitialized,
    login: handleLogin,
    logout: handleLogout,
    //register: handleRegister,
  };

  return <AuthContext.Provider value={values}>{children}</AuthContext.Provider>;
};

function postUser({ username, password }) {
  return fetch("https://tfts.yalin.app/session", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  }).then((response) => {
    if (response.ok) {
      return response.json();
    } else {
      return null;
    }
  });
}

function getUser() {
  return fetch("https://tfts.yalin.app/session", {
    headers: {
      "Content-Type": "application/json",
    },
  }).then((response) => {
    if (response.ok) {
      return response.json();
    } else {
      return null;
    }
  });
}

const useAuth = () => useContext(AuthContext);
export { AuthContext, AuthProvider, useAuth };
