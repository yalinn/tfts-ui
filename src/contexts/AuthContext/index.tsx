// ** React Imports
import React, {
  createContext,
  useEffect,
  useState,
  ReactNode,
  useContext,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
const storeData = async (key: string, value: string | null) => {
  if (!value) return;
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
      /* console.log({ value }); */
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
const removeItem = async (key) => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error('Error removing item:', error);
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
  register: () => Promise.resolve(),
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
        storeObjectData("userData", null);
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
      } else {
        setLoading(false);
      }
    }
  }, []);

  const handleLogin = (
    params: LoginParams,
    errorCallback?: ErrCallbackType
  ) => {
    patchUser({ username: params.username, password: params.password })
      .then(async (res) => {
        if (res.token) {
          storeData("token", res.token).then(() => {
            getUser().then((data) => {
              setUser({ ...data });
            });
          });
        } else {
          throw new Error("Invalid username or password");
        }
      })
      .catch((err) => {
        if (errorCallback) errorCallback(err);
      });
  };

  const handleLogout = () => {
    removeItem("userData");
    removeItem("token");
    setUser(null);
    setIsInitialized(false);
    destroyUser();
  };

  const handleRegister = (
    params: LoginParams,
    errorCallback?: ErrCallbackType
  ) => {
    postUser({ username: params.username, password: params.password })
      .then(async (res) => {
        if (res.token) {
          storeData("token", res.token).then(() => {
            getUser().then((data) => {
              setUser({ ...data });
            });
          });
        } else {
          throw new Error("Username already exists");
        }
      })
      .catch((err) => {
        if (errorCallback) errorCallback(err);
      });
  };

  const values: AuthValuesType = {
    user,
    loading,
    setUser,
    setLoading,
    isInitialized,
    setIsInitialized,
    login: handleLogin,
    logout: handleLogout,
    register: handleRegister,
  };

  return <AuthContext.Provider value={values}>{children}</AuthContext.Provider>;
};

function patchUser({ username, password }) {
  return fetch("https://tfts.yalin.app/session", {
    method: "PATCH",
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
  return getData("token")
    .then((token) => {
      if (!token) {
        return null;
      }
      return fetch("https://tfts.yalin.app/session", {
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
      }).then((response) => {
        if (response.ok) {
          return response.json();
        } else {
          return null;
        }
      });
    })
    .catch((err) => {
      console.log({ err });
      return null;
    });
}

function destroyUser() {
  return fetch("https://tfts.yalin.app/session", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  });
}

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

const useAuth = () => useContext(AuthContext);
export { AuthContext, AuthProvider, useAuth };
