import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Login from '../../app/login.jsx';
import Register from '../../app/register.jsx';
import AllRoutes from '../../app/(auth)/(root)/(admin)/routes/index.jsx';
import RouteDetails from '../../src/components/RouteDetails.jsx';

const Stack = createStackNavigator();

function AllRoutesNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="AllRoutes" component={AllRoutes} />
      <Stack.Screen name="RouteDetails" component={RouteDetails} />
    </Stack.Navigator>
  );
}

const AuthNavigator: React.FC = () => {
  return (
    <Stack.Navigator initialRouteName="Login">
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Register" component={Register} />
      <Stack.Screen name="AllRoutesNavigator" component={AllRoutesNavigator} />
    </Stack.Navigator>
  );
}

export default AuthNavigator;
