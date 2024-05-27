import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Login from '../../app/login.jsx';
import Register from '../../app/register.jsx';
import AllRoutes from '../../app/(auth)/(root)/routes/index.js';
import AdminSelectedRouteScreen from '../../src/components/AdminSelectedRouteScreen';
import AdminRouteEditorScreen from '../../src/components/AdminRouteEditorScreen';

const AllRoutesStack = createStackNavigator();

function AllRoutesNavigator() {
  return (
    <AllRoutesStack.Navigator>
      <AllRoutesStack.Screen name="SelectedRouteScreen" component={AdminSelectedRouteScreen} />
      <AllRoutesStack.Screen name="RouteEditor" component={AdminRouteEditorScreen} />
    </AllRoutesStack.Navigator>
  );
}

const Stack = createStackNavigator();

const AuthNavigator: React.FC = () => {
  return (
    <Stack.Navigator initialRouteName="Login">
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Register" component={Register} />
      <Stack.Screen name="AllRoutes" component={AllRoutesNavigator} />
      <Stack.Screen name="AdminSelectedRouteScreen" component={AdminSelectedRouteScreen} />
      <Stack.Screen name="AdminRouteEditorScreen" component={AdminRouteEditorScreen} />
    </Stack.Navigator>
  );
}

export default AuthNavigator;