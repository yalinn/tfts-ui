import React, { useState } from 'react';
import LoginScreen from './LoginScreen';
import UserPassengerHomeScreen from './UserPassengerHomeScreen';
import UserDriverHomeScreen from './UserDriverHomeScreen';
import UserHomeScreen from './UserHomeScreen';

const App = () => {
  const [userType, setUserType] = useState(null);

  const handleLogin = (loggedInUserType) => {
    setUserType(loggedInUserType);
  };

  return (
    <React.Fragment>
      {!userType && <LoginScreen onLogin={handleLogin} />}
      {userType === 'passenger' && <UserPassengerHomeScreen />}
      {userType === 'driver' && <UserDriverHomeScreen />}
      {userType === 'admin' && <UserHomeScreen />}
      {/* More users here!!*/}
      
    </React.Fragment>
  );
};

export default App;
