
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, FlatList } from 'react-native';
import { database } from '../firebaseConfig';
import { ref, onValue } from 'firebase/database';

const ProfileScreen = ({ route }) => {
  const { userId, userEmail } = route.params;
  const [rsvpdEvents, setRsvpdEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;

    const eventsRef = ref(database, 'events');
    const attendeesRef = ref(database, 'attendees');

    // Fetch all events and all attendees to cross-reference
    onValue(eventsRef, (eventsSnapshot) => {
      const eventsData = eventsSnapshot.val();
      
      onValue(attendeesRef, (attendeesSnapshot) => {
        const attendeesData = attendeesSnapshot.val();
        const userRsvps = [];

        if (eventsData && attendeesData) {
          for (const eventId in eventsData) {
            // Check if the event has attendees and if the user is one of them
            if (attendeesData[eventId] && attendeesData[eventId][userId]) {
              userRsvps.push({ id: eventId, ...eventsData[eventId] });
            }
          }
        }
        setRsvpdEvents(userRsvps);
        setLoading(false);
      }, { onlyOnce: true }); // We only need to check attendees once per event load
    }, { onlyOnce: true }); // Fetch events once

  }, [userId]);

  if (loading) {
    return <ActivityIndicator size="large" style={styles.loader} />;
  }

  const renderEvent = ({ item }) => (
    <View style={styles.eventItem}>
      <Text style={styles.eventTitle}>{item.title}</Text>
      <Text style={styles.eventMeta}>{item.location} - {new Date(item.date).toLocaleDateString()}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{userEmail}'s Profile</Text>
      <Text style={styles.sectionTitle}>Events Attending</Text>
      <FlatList
        data={rsvpdEvents}
        renderItem={renderEvent}
        keyExtractor={item => item.id}
        ListEmptyComponent={<Text style={styles.emptyText}>Not attending any events yet.</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#FDF5E6',
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#363636',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingBottom: 5,
  },
  eventItem: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  eventMeta: {
    fontSize: 12,
    color: 'gray',
    marginTop: 8,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 14,
    color: 'gray',
  },
});

export default ProfileScreen;
