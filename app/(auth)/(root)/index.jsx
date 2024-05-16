import UserPassengerHomeScreen from "@/components/UserPassengerHomeScreen";
import UserDriverHomeScreen from "@/components/UserDriverHomeScreen";
import UserAdminHomeScreen from "@/components/UserAdminHomeScreen";
import { useAuth } from "@/contexts/AuthContext";
import { Fragment } from "react";

const App = () => {
  const { user, setUser } = useAuth();
  const userType = user?.userType;
  return (
    <Fragment>
      {userType === "passenger" && <UserPassengerHomeScreen />}
      {userType === "driver" && <UserDriverHomeScreen />}
      {userType === "admin" && <UserAdminHomeScreen />}
      {userType === "" && <UserPassengerHomeScreen />}
      {/* More users here!!*/}
    </Fragment>
  );
};

export default App;
