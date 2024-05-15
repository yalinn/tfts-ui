import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Login from '../../app/login.jsx';
import Register from '../../app/register.jsx';

const Stack = createStackNavigator();

const AuthNavigator: React.FC = () => {
  return (
    <Stack.Navigator initialRouteName="Login">
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Register" component={Register} />
    </Stack.Navigator>
  );
}

export default AuthNavigator;