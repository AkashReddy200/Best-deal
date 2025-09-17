import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';
import 'firebase/compat/storage';

const firebaseConfig = {
  apiKey: "AIzaSyCWCATnsAmOBV9wvmC8LgoMYnNfP4fcyNU",
  authDomain: "react-e130e.firebaseapp.com",
  projectId: "react-e130e",
  storageBucket: "react-e130e.appspot.com",
  messagingSenderId: "220701523610",
  appId: "1:220701523610:web:cbbd3de47a79b77b23a923",
  measurementId: "G-DNYST051YP"
};

export const Firebase = firebase.initializeApp(firebaseConfig);
export const Auth = Firebase.auth();
export const DB = Firebase.firestore();
export const Storage = Firebase.storage();
