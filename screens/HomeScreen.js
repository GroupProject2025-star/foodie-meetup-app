
import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, FlatList, Alert, TouchableOpacity } from 'react-native';
import { auth, database } from '../firebaseConfig';
import { signOut } from 'firebase/auth';
import { ref, set, onValue } from 'firebase/database';
import { MaterialIcons } from '@expo/vector-icons'; // Import icons

const HomeScreen = ({ navigation }) => {
  const [events, setEvents] = useState([]);

  // Listener for fetching data
  useEffect(() => {
    const eventsRef = ref(database, 'events/');
    const unsubscribe = onValue(eventsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const eventsList = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        setEvents(eventsList);
      } else {
        setEvents([]);
      }
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  const addSampleData = () => {
    const eventsRef = ref(database, 'events/');
    const sampleEvents = {
      evt1: {
        title: 'Taco Tuesday Fiesta',
        description: 'Authentic street tacos and margaritas.',
        date: '2025-10-07T18:00:00Z',
        location: 'Downtown Square',
        category: 'Mexican'
      },
      evt2: {
        title: 'Artisan Coffee Tasting',
        description: 'Explore single-origin coffees from around the world.',
        date: '2025-10-11T10:00:00Z',
        location: 'The Daily Grind Cafe',
        category: 'Coffee'
      },
      evt3: {
        title: 'Italian Pasta Making Workshop',
        description: 'Learn to make fresh pasta from scratch with Chef Isabella.',
        date: '2025-10-15T17:30:00Z',
        location: 'Culinary Institute',
        category: 'Workshop'
      }
    };

    set(eventsRef, sampleEvents)
      .then(() => {
        Alert.alert('Success', 'Sample events have been added to the database!');
      })
      .catch((error) => {
        Alert.alert('Error', error.message);
      });
  };

  const handleLogout = () => {
    signOut(auth).catch(error => console.error(error));
  };

  const renderEvent = ({ item }) => (
    <TouchableOpacity onPress={() => navigation.navigate('EventDetails', { eventId: item.id })} style={styles.card}>
      <View style={styles.cardContent}>
        <Text style={styles.eventTitle}>{item.title}</Text>
        <Text style={styles.eventDescription}>{item.description}</Text>
        <View style={styles.metaContainer}>
          <View style={styles.metaItem}>
            <MaterialIcons name="location-on" size={14} color="#555" />
            <Text style={styles.eventMeta}>{item.location}</Text>
          </View>
          <View style={styles.metaItem}>
            <MaterialIcons name="date-range" size={14} color="#555" />
            <Text style={styles.eventMeta}>{new Date(item.date).toLocaleDateString()}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Foodie Meetups</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity onPress={() => navigation.navigate('Profile', { userId: auth.currentUser.uid, userEmail: auth.currentUser.email })} style={styles.iconButton}>
            <MaterialIcons name="person" size={24} color="#363636" />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleLogout} style={styles.iconButton}>
            <MaterialIcons name="logout" size={24} color="#FF6347" />
          </TouchableOpacity>
        </View>
      </View>
      <Button title="Add Sample Events (One Time)" onPress={addSampleData} />
      <FlatList
        data={events}
        renderItem={renderEvent}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListEmptyComponent={<Text style={styles.emptyText}>No events found. Try adding sample data.</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: '#FDF5E6',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  headerButtons: {
    flexDirection: 'row',
  },
  iconButton: {
    marginLeft: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#363636',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardContent: {
    padding: 16,
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  eventDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  metaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  eventMeta: {
    fontSize: 12,
    color: '#555',
    marginLeft: 4,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: 'gray',
  },
});

export default HomeScreen;
