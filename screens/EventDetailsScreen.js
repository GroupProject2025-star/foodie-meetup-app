import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ActivityIndicator, 
  FlatList, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform 
} from 'react-native';
import { auth, database } from '../firebaseConfig';
import { ref, onValue, push, serverTimestamp, set, remove } from 'firebase/database';
import { MaterialIcons } from '@expo/vector-icons';

const EventDetailsScreen = ({ route, navigation }) => {
  const { eventId } = route.params;
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [attendees, setAttendees] = useState([]);
  const [isAttending, setIsAttending] = useState(false);

  useEffect(() => {
    if (!eventId || !auth.currentUser) return;
    const userId = auth.currentUser.uid;

    const eventRef = ref(database, `events/${eventId}`);
    const eventUnsubscribe = onValue(eventRef, (snapshot) => {
      setEvent(snapshot.val());
      setLoading(false);
    });

    const attendeesRef = ref(database, `attendees/${eventId}`);
    const attendeesUnsubscribe = onValue(attendeesRef, (snapshot) => {
      const data = snapshot.val();
      const attendeesList = data ? Object.keys(data).map(key => ({ id: key, ...data[key] })) : [];
      setAttendees(attendeesList);
      setIsAttending(attendeesList.some(attendee => attendee.id === userId));
    });

    const commentsRef = ref(database, `comments/${eventId}`);
    const commentsUnsubscribe = onValue(commentsRef, (snapshot) => {
      const data = snapshot.val();
      const commentsList = data ? Object.keys(data).map(key => ({ id: key, ...data[key] })).sort((a, b) => b.timestamp - a.timestamp) : [];
      setComments(commentsList);
    });

    return () => {
      eventUnsubscribe();
      attendeesUnsubscribe();
      commentsUnsubscribe();
    };
  }, [eventId, auth.currentUser]);

  const handleRsvp = () => {
    if (!auth.currentUser) return;
    const { uid, email } = auth.currentUser;
    const userRsvpRef = ref(database, `attendees/${eventId}/${uid}`);
    isAttending ? remove(userRsvpRef) : set(userRsvpRef, { email });
  };

  const handlePostComment = () => {
    if (newComment.trim() === '' || !auth.currentUser) return;
    const { uid, email } = auth.currentUser;
    const newCommentRef = push(ref(database, `comments/${eventId}`));
    set(newCommentRef, { text: newComment.trim(), timestamp: serverTimestamp(), userId: uid, userEmail: email });
    setNewComment('');
  };

  if (loading) {
    return <ActivityIndicator size="large" style={styles.loader} />;
  }

  if (!event) {
    return <Text style={styles.errorText}>Event not found.</Text>;
  }

  const renderComment = ({ item }) => (
    <View style={styles.commentItem}>
      <Text style={styles.commentUser}>{item.userEmail}</Text>
      <Text style={styles.commentText}>{item.text}</Text>
      <Text style={styles.commentTime}>{new Date(item.timestamp).toLocaleString()}</Text>
    </View>
  );

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.container} keyboardVerticalOffset={90}>
      <FlatList
        data={comments}
        renderItem={renderComment}
        keyExtractor={item => item.id}
        ListHeaderComponent={
          <View style={styles.headerContainer}>
            <Text style={styles.title}>{event.title}</Text>
            <Text style={styles.description}>{event.description}</Text>
            <TouchableOpacity onPress={handleRsvp} style={[styles.rsvpButton, {backgroundColor: isAttending ? '#555' : '#FF6347'}]}>
              <Text style={styles.rsvpButtonText}>{isAttending ? `Attending (${attendees.length})` : `RSVP (${attendees.length})`}</Text>
            </TouchableOpacity>
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Comments</Text>
            </View>
          </View>
        }
        ListEmptyComponent={<Text style={styles.emptyText}>No comments yet. Be the first!</Text>}
      />
      <View style={styles.commentInputContainer}>
        <TextInput style={styles.input} value={newComment} onChangeText={setNewComment} placeholder="Write a comment..." />
        <TouchableOpacity onPress={handlePostComment} style={styles.postButton}>
          <MaterialIcons name="send" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FDF5E6' },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  headerContainer: { padding: 16 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 8, color: '#363636' },
  description: { fontSize: 16, color: '#555', marginBottom: 20, lineHeight: 22 },
  rsvpButton: { padding: 14, borderRadius: 30, marginVertical: 20, alignItems: 'center' },
  rsvpButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  sectionContainer: { borderTopWidth: 1, borderTopColor: '#eee', paddingTop: 16, marginBottom: 10 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  commentItem: { backgroundColor: '#fff', padding: 12, borderRadius: 8, marginBottom: 10, marginHorizontal: 16 },
  commentUser: { fontWeight: 'bold', fontSize: 12, color: '#363636' },
  commentText: { fontSize: 14, marginTop: 4, color: '#555' },
  commentTime: { fontSize: 10, color: 'gray', textAlign: 'right', marginTop: 8 },
  commentInputContainer: { flexDirection: 'row', padding: 16, borderTopWidth: 1, borderTopColor: '#ddd', backgroundColor: '#fff' },
  input: { flex: 1, backgroundColor: '#f0f0f0', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10, marginRight: 10 },
  postButton: { backgroundColor: '#FF6347', padding: 12, borderRadius: 50, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 14, color: 'gray', paddingHorizontal: 16, marginTop: 10 },
  errorText: { textAlign: 'center', marginTop: 50, fontSize: 16, color: 'red' },
});

export default EventDetailsScreen;