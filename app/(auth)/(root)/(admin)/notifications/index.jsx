import { Fragment } from "react";
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native";
import { useAuth } from "@/contexts/AuthContext";
import { getItem } from "@/utils/AsyncStorage";

export default function Page() {
  const { logout } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [groupedNotifications, setGroupedNotifications] = useState([]);
  const [sortType, setSortType] = useState("route");
  const [sortAsc, setSortAsc] = useState(true);

  useEffect(() => {
    fetchNotifications().then((n) => {
      if (n?.error) {
        logout();
        return;
      }
      setNotifications(n || []);
    });
  }, []);

  useEffect(() => {
    groupNotifications(notifications);
  }, [notifications, sortType, sortAsc]);

  const groupNotifications = (notifications) => {
    const grouped = notifications.reduce((acc, notification) => {
      const { route, type } = notification;
      if (!acc[route]) {
        acc[route] = {};
      }
      if (!acc[route][type]) {
        acc[route][type] = [];
      }
      acc[route][type].push(notification);
      return acc;
    }, {});

    const groupedArray = [];
    for (const route in grouped) {
      for (const type in grouped[route]) {
        groupedArray.push({
          route,
          type,
          notifications: grouped[route][type],
          count: grouped[route][type].length,
          latest: grouped[route][type].sort((a, b) => new Date(b.created_at) - new Date(a.created_at))[0].created_at
        });
      }
    }

    if (sortType) {
      groupedArray.sort((a, b) => {
        let comparison = 0;
        if (a[sortType] > b[sortType]) {
          comparison = 1;
        } else if (a[sortType] < b[sortType]) {
          comparison = -1;
        }
        return sortAsc ? comparison : -comparison;
      });
    }

    setGroupedNotifications(groupedArray);
  };

  const getTimePassed = (timestamp) => {
    const now = Date.now();
    const timePassed = now - timestamp;
    const secondsPassed = Math.floor(timePassed / 1000);

    if (secondsPassed < 60) {
      return `${secondsPassed} seconds ago`;
    }
    const minutesPassed = Math.floor(secondsPassed / 60);
    if (minutesPassed < 60) {
      return `${minutesPassed} minutes ago`;
    }
    const hoursPassed = Math.floor(minutesPassed / 60);
    if (hoursPassed < 24) {
      return `${hoursPassed} hours ago`;
    }
    const daysPassed = Math.floor(hoursPassed / 24);
    return `${daysPassed} days ago`;
  };

  return (
    <Fragment>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => {
              setSortType("route");
              setSortAsc(!sortAsc);
            }}
            style={styles.headerCell}
          >
            <Text style={styles.headerText}>Route</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setSortType("type");
              setSortAsc(!sortAsc);
            }}
            style={styles.headerCell}
          >
            <Text style={styles.headerText}>Type</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setSortType("latest");
              setSortAsc(!sortAsc);
            }}
            style={styles.headerCell}
          >
            <Text style={styles.headerText}>Latest</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setSortType("count");
              setSortAsc(!sortAsc);
            }}
            style={styles.headerCell}
          >
            <Text style={styles.headerText}>Count</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={groupedNotifications}
          renderItem={({ item }) => (
            <View style={styles.notificationItem}>
              <Text style={styles.notificationText}>{item.route}</Text>
              <Text style={styles.notificationText}>{item.type}</Text>
              <Text style={styles.notificationText}>{getTimePassed(new Date(item.latest).getTime())}</Text>
              <Text style={styles.notificationText}>{item.count}</Text>
            </View>
          )}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.contentContainer}
        />
      </View>
    </Fragment>
  );
}

export async function fetchNotifications() {
  const token = await getItem("token");
  try {
    return await fetch("https://tfts.yalin.app/reports", {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }).then((response) => {
      return response.json();
    });
  } catch (error) {
    console.error("Error fetching notifications:", error);
    return dummyNotifications;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#333333",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    backgroundColor: "#f0c54e",
  },
  headerCell: {
    flex: 1,
    alignItems: "center",
  },
  headerText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  contentContainer: {
    backgroundColor: "#d7a948",
  },
  notificationItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
  },
  notificationText: {
    fontSize: 16,
    flex: 1,
    textAlign: "center",
  },
});

export const dummyNotifications = [
  {
    id: "b9a7b1b0-7b1b-4b1b-8b1b-7b1b7b1b7b1b",
    type: "type 1",
    created_at: "2024-04-29T20:52:47Z",
    plate: "06 C 123",
    route: "balgat",
    location: {
      latitude: 39.92113,
      longitude: 32.85399,
    },
    notifierID: "c9a7b1b0-7b1b-4b1b-8b1b-7b1b7b1b7b1b",
  },
  {
    id: "b9a7b1b0-7b1b-4b1b-8b1b-8b1b7b1b7b1b",
    type: "type 2",
    created_at: "2024-04-29T20:52:47Z",
    plate: "06 C 123",
    route: "kizilay",
    location: {
      latitude: 39.92113,
      longitude: 32.85399,
    },
    notifierID: "c9a7b1b0-7b1b-4b1b-8b1b-8b1b7b1b7b1b",
  },
  {
    id: "b9a7b1b0-7b1b-4b1b-8b1b-9b1b7b1b7b1b",
    type: "type 2",
    created_at: "2024-04-29T20:52:47Z",
    plate: "06 C 123",
    route: "batikent",
    location: {
      latitude: 39.92113,
      longitude: 32.85399,
    },
    notifierID: "c9a7b1b0-7b1b-4b1b-8b1b-9b1b7b1b7b1b",
  },
  {
    id: "b9a7b1b0-7b1b-4b1b-8b1b-1b1b7b1b7b1b",
    type: "type 1",
    created_at: "2024-04-29T20:52:47Z",
    plate: "06 C 123",
    route: "batikent",
    location: {
      latitude: 39.92113,
      longitude: 32.85399,
    },
    notifierID: "c9a7b1b0-7b1b-4b1b-8b1b-1b1b7b1b7b1b",
  },
  {
    id: "b9a7b1b0-7b1b-4b1b-8b1b-2b1b7b1b7b1b",
    type: "type 3",
    created_at: "2024-04-29T20:52:47Z",
    plate: "06 C 123",
    route: "balgat",
    location: {
      latitude: 39.92113,
      longitude: 32.85399,
    },
    notifierID: "c9a7b1b0-7b1b-4b1b-8b1b-2b1b7b1b7b1b",
  },
];
