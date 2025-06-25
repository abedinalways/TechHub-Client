// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from 'firebase/auth';
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCkquLrPwlPA492BIf0lr6G9mxm4nla2mk",
  authDomain: "tech-hub-685fd.firebaseapp.com",
  projectId: "tech-hub-685fd",
  storageBucket: "tech-hub-685fd.firebasestorage.app",
  messagingSenderId: "250838296689",
  appId: "1:250838296689:web:38ead79ae09b4e6b92d3d0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);