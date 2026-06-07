
import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyCQ9n5Rw42xmaf_BwrUGXXrEV4vc-HnxeI",
  authDomain: "fir-loginapp-397af.firebaseapp.com",
  projectId: "fir-loginapp-397af",
  storageBucket: "fir-loginapp-397af.firebasestorage.app",
  messagingSenderId: "946417469723",
  appId: "1:946417469723:web:6d6a686945fe1b47f66bbe",
  measurementId: "G-7KER32W2TW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth with persistence (fixes the warning)
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

const db = getFirestore(app);

export { auth, db };