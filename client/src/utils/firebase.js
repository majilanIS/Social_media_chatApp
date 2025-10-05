// src/firebase.js
import { initializeApp } from "firebase/app";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { getAnalytics } from "firebase/analytics";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCgKY_psoqjWvY6tL4LvyzVmT1NwVRiZkw",
  authDomain: "social-media-app-ace6b.firebaseapp.com",
  projectId: "social-media-app-ace6b",
  storageBucket: "social-media-app-ace6b.firebasestorage.app",
  messagingSenderId: "845115646363",
  appId: "1:845115646363:web:f0652aaec1c226e498c13e",
  measurementId: "G-NEWSN1YNGT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const storage = getStorage(app);
const analytics = getAnalytics(app);

// Upload image function
export async function uploadImage(file) {
  if (!file) return null;
  try {
    // Use unique filename to avoid overwriting
    const uniqueName = Date.now() + "_" + file.name;
    const storageRef = ref(storage, "uploads/" + uniqueName);

    // Upload file
    await uploadBytes(storageRef, file);

    // Get download URL
    const url = await getDownloadURL(storageRef);
    console.log("File available at", url);
    return url;
  } catch (error) {
    console.error("Upload failed:", error);
    return null;
  }
}
