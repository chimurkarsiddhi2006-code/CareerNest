import { initializeApp }
from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import { getAuth }
from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import { getFirestore }
from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";



// Your Firebase Config
const firebaseConfig = {

apiKey: "AIzaSyCtTVAuCRXK1bjBMzB93Lk6dsO-RO0pNF4",

authDomain: "careernest-95f74.firebaseapp.com",

projectId: "careernest-95f74",

storageBucket: "careernest-95f74.firebasestorage.app",

messagingSenderId: "884421217112",

appId: "1:884421217112:web:f9b8b05c8c97c476f3332d"

};


// Initialize Firebase
const app =
initializeApp(firebaseConfig);


// Services
const auth =
getAuth(app);

const db =
getFirestore(app);


// Export
export {
auth,
db
};