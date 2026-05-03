// screens/HomeScreen.js
import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, ActivityIndicator
} from 'react-native';
import { auth, db } from '../config/firebase';
import { signOut } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

export default function HomeScreen() {
  const [note, setNote] = useState('');
  const [savedNote, setSavedNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const user = auth.currentUser;

  const userDocRef = doc(db, 'users', user.uid);

  // Load saved note
  useEffect(() => {
    const loadNote = async () => {
      try {
        const docSnap = await getDoc(userDocRef);
        if (docSnap.exists()) {
          setSavedNote(docSnap.data().note || 'No note saved yet');
        } else {
          setSavedNote('No note saved yet');
        }
      } catch (error) {
        console.error('Error loading note:', error);
        setSavedNote('Error loading note');
      }
      setFetching(false);
    };
    loadNote();
  }, []);

  const handleSaveNote = async () => {
    if (!note.trim()) {
      Alert.alert('Error', 'Please enter a note');
      return;
    }
    setLoading(true);
    try {
      await setDoc(userDocRef, {
        note: note.trim(),
        email: user.email,
        updatedAt: new Date().toISOString()
      });
      setSavedNote(note.trim());
      setNote('');
      Alert.alert('Success', 'Note saved successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to save note: ' + error.message);
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      Alert.alert('Logout Failed', error.message);
    }
  };

  if (fetching) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>Welcome!</Text>
        <Text style={styles.emailText}>{user?.email}</Text>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Enter Your Note</Text>
        <TextInput
          style={styles.textInput}
          placeholder="Write something..."
          value={note}
          onChangeText={setNote}
          multiline
        />
        <TouchableOpacity style={styles.saveButton} onPress={handleSaveNote} disabled={loading}>
          {loading ? <ActivityIndicator size="small" color="#fff" /> : <Text style={styles.saveButtonText}>Save to Firebase</Text>}
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Saved Note</Text>
        <View style={styles.savedNoteContainer}>
          <Text style={styles.savedNoteText}>{savedNote}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20 },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { backgroundColor: '#007AFF', borderRadius: 12, padding: 20, marginBottom: 20, alignItems: 'center' },
  welcomeText: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 8 },
  emailText: { fontSize: 16, color: '#fff', marginBottom: 16 },
  logoutButton: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20 },
  logoutButtonText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 20, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#333', marginBottom: 16 },
  textInput: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, fontSize: 16, minHeight: 80, textAlignVertical: 'top', marginBottom: 16 },
  saveButton: { backgroundColor: '#007AFF', borderRadius: 8, paddingVertical: 12, alignItems: 'center' },
  saveButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  savedNoteContainer: { backgroundColor: '#f8f9fa', borderRadius: 8, padding: 16, minHeight: 80 },
  savedNoteText: { fontSize: 16, color: '#333' },
});