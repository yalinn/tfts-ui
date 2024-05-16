// ** React Imports
import React, {
  createContext,
  useEffect,
  useState,
  ReactNode,
  useContext,
} from "react";

// ** Types
import {
  AuthValuesType,
  RegisterParams,
  LoginParams,
  ErrCallbackType,
  UserDataType,
} from "./types";
import { getItem, setItem, removeItem } from "@/utils/AsyncStorage";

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
        setItem("user", null);
        setUser(null);
        setLoading(false);
      });
  };
  useEffect(() => {
    if (user) {
      setItem("user", user);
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
          setItem("token", res.token).then(() => {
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
    removeItem("user");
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
          setItem("token", res.token).then(() => {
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
  return getItem("user").then((data) => {
    if (data) {
      return data;
    }
    return getSession().then((data) => {
      if (data) {
        setItem("user", data);
        return data;
      }
      return null;
    });
  });
}

function getSession() {
  return getItem("token")
    .then((token) => {
      if (!token) {
        return null;
      }
      console.log("fetching user data");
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
