import UserPassengerHomeScreen from "@/components/UserPassengerHomeScreen";
import UserDriverHomeScreen from "@/components/UserDriverHomeScreen";
import UserHomeScreen from "@/components/UserHomeScreen";
import { useAuth } from "@/contexts/AuthContext";
import { Fragment } from "react";

const App = () => {
  const { user, setUser } = useAuth();
  const userType = user?.userType;
  console.log({ userType });

  return (
    <Fragment>
      {userType === "passenger" && <UserPassengerHomeScreen />}
      {userType === "driver" && <UserDriverHomeScreen />}
      {userType === "admin" && <UserAdminHomeScreen />}
      {/* More users here!!*/}
    </Fragment>
  );
};

export default App;
