// Import the functions you need from the SDKs you need
import { initializeApp,getApps } from "firebase/app";
import { Auth, getAuth } from "firebase/auth";
import { FirebaseStorage, getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCp93dURqonrl4EMAaE_FFH10JMPsBmj7o",
  authDomain: "fire-homes-course-c6313.firebaseapp.com",
  projectId: "fire-homes-course-c6313",
  storageBucket: "fire-homes-course-c6313.firebasestorage.app",
  messagingSenderId: "711899978198",
  appId: "1:711899978198:web:ce8c0ecd8d9ee3761f2c77"
};

// Initialize Firebase
const currentApps = getApps();
let auth: Auth;
let storage: FirebaseStorage;
if(!currentApps.length){
    const app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    storage = getStorage(app);
}else{
   const app = currentApps[0];
   auth = getAuth(app);
    storage = getStorage(app);
}

export {auth,storage};

