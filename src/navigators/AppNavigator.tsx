import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Login from '../../app/login.jsx';
import Register from '../../app/register.jsx';
import AllRoutes from '../../app/(auth)/(root)/routes/index.jsx';
import AdminSelectedRouteScreen from '../../src/components/AdminSelectedRouteScreen';
import AdminRouteEditorScreen from '../../src/components/AdminRouteEditorScreen';
import EditDriversScreen from '../../src/components/EditDriversScreen';

const Stack = createStackNavigator();

function AllRoutesNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="AllRoutes" component={AllRoutes} />
      <Stack.Screen name="SelectedRouteScreen" component={AdminSelectedRouteScreen} />
      <Stack.Screen name="RouteEditor" component={AdminRouteEditorScreen} />
      <Stack.Screen name="EditDrivers" component={EditDriversScreen} />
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
