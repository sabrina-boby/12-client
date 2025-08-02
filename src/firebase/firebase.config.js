
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAcOhkE0ojfIeMW_QkfYaJ5PH4CoJBF-pw",
  authDomain: "blood-donation-44539.firebaseapp.com",
  projectId: "blood-donation-44539",
  storageBucket: "blood-donation-44539.firebasestorage.app",
  messagingSenderId: "770592422736",
  appId: "1:770592422736:web:e59b9969e57697a08bca55"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;