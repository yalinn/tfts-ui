import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const dummyNotifications = [
    {
      id: "b9a7b1b0-7b1b-4b1b-8b1b-7b1b7b1b7b1b",
      type: "type 1",
      date: 1711402636,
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
      date: 1711402036,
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
      date: 1711382636,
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
      date: 1711392936,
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
      date: 1711400000,
      plate: "06 C 123",
      route: "balgat",
      location: {
        latitude: 39.92113,
        longitude: 32.85399,
      },
      notifierID: "c9a7b1b0-7b1b-4b1b-8b1b-2b1b7b1b7b1b",
    },
  ];

async function fetchNotifications() {
  try {
    return await fetch("https://tfts.yalin.app/reports", {
      headers: {
        "Content-Type": "application/json",
      },
    }).then((response) => response.json());
  } catch (error) {
    return dummyNotifications;
  }
}

function AllNotifications() {
  const [allReports, setAllReports] = useState([]);
  const [recentReports, setRecentReports] = useState([]);

  useEffect(() => {
    fetchNotifications().then(data => {
      setAllReports(data);
      const lastFiveReports = data.slice(-5);
      setRecentReports(lastFiveReports);
    });
  }, []);

  return (
    <div>
      {recentReports.map((report, index) => (
        <Link key={index} to={`/AdminNotificationScreen/${report.id}`}>
          <p>*{report.type}*: *{report.routeName}* route *{new Date(report.time).toLocaleString()}*</p>
        </Link>
      ))}
      <Link to="/AdminNotificationScreen">See all notifications</Link>
    </div>
  );
}

export default AllNotifications;