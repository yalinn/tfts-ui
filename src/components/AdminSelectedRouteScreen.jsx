import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import MapView, { Marker } from 'react-native-maps';
import { getItem } from "@/utils/AsyncStorage";

const AdminSelectedRouteScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { routeId } = route.params;
  const [routeDetails, setRouteDetails] = useState(null);

  useEffect(() => {
    const fetchRouteDetails = async () => {
      const token = await getItem("token");
      try {
        const response = await fetch(`https://tfts.yalin.app/roads/${routeId}`, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await response.json();
        setRouteDetails(data);
      } catch (error) {
        console.error('Error fetching route details:', error);
      }
    };

    fetchRouteDetails();
  }, [routeId]);

  if (!routeDetails) {
    return <Text>Loading...</Text>;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{routeDetails.name}</Text>
      <MapView style={styles.map}>
        {routeDetails.stops.map((stop, index) => {
          const [name, lat, long] = stop.split(',');
          return (
            <Marker
              key={index}
              coordinate={{ latitude: parseFloat(lat), longitude: parseFloat(long) }}
              title={name}
            />
          );
        })}
      </MapView>
      <Button
        title="Edit Route"
        onPress={() => navigation.navigate('RouteEditor', { routeId: routeDetails.id })}
      />
      <Button
        title="Edit Drivers"
        onPress={() => navigation.navigate('EditDrivers')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  map: {
    width: '100%',
    height: '70%',
  },
});

export default AdminSelectedRouteScreen;
