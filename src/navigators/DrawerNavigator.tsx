import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Admin from '../components/UserAdminHomeScreen.jsx';
import Driver from '../components/UserDriverHomeScreen.jsx';
import Passenger from '../components/UserPassengerHomeScreen.jsx';

const Drawer = createDrawerNavigator();

const DrawerNavigator: React.FC = () => {
  return (
    <Drawer.Navigator initialRouteName="UserGroup1">
      <Drawer.Screen name="Admin" component={Admin} />
      <Drawer.Screen name="Driver" component={Driver} />
      <Drawer.Screen name="Passenger" component={Passenger} />
    </Drawer.Navigator>
  );
}

export default DrawerNavigator;