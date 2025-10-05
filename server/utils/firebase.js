const admin = require("firebase-admin");
const { getStorage } = require("firebase-admin/storage");
const fs = require("fs");

// Service account JSON
const serviceAccount = require('../serviceAccountKey.json');

// Initialize Firebase Admin
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  storageBucket: "social-media-app-ace6b.appspot.com",
});

const bucket = getStorage().bucket();

async function uploadFile(file) {
  const tempPath = "./" + file.name;
  await file.mv(tempPath);

  // Use unique name to prevent overwriting
  const uniqueName = Date.now() + "_" + file.name;

  // Upload to Firebase
  await bucket.upload(tempPath, { destination: "uploads/" + uniqueName });

  // Remove local temp file
  fs.unlinkSync(tempPath);

  // Get signed URL
  const fileRef = bucket.file("uploads/" + uniqueName);
  const [url] = await fileRef.getSignedUrl({
    action: "read",
    expires: "03-01-2500",
  });

  return url;
}

module.exports = { uploadFile };
