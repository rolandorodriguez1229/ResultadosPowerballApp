// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
const firebaseConfig = {
  projectId: 'lottovision-hispana',
  appId: '1:481681995651:web:66d8ac5857e14b6340e8b6',
  storageBucket: 'lottovision-hispana.firebasestorage.app',
  apiKey: 'AIzaSyD6e6N55gxsd3mmv9A8FXG_y0k2ClNSkis',
  authDomain: 'lottovision-hispana.firebaseapp.com',
  messagingSenderId: '481681995651',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
