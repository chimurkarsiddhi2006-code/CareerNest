import { auth, db } from "./firebase.js";

import {
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

document.getElementById("login").addEventListener("click", async () => {

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {

        const userCredential = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        const uid = userCredential.user.uid;
        console.log("Login Successful");
        console.log("Email:", email);

        localStorage.setItem("userEmail", email);

        console.log("Stored Email:", localStorage.getItem("userEmail"));
        localStorage.setItem("userEmail", email);

        const userRef = doc(db, "users", uid);
        const userSnap = await getDoc(userRef);

        if (!userSnap.exists()) {
            alert("User profile not found in Firestore.");
            return;
        }

        const role = userSnap.data().role;

        if (role === "candidate") {
            window.location.href = "candidate.html";
        } else {
            window.location.href = "employer.html";
        }

    }
    catch (error) {
        console.log("Code:", error.code);
        console.log("Message:", error.message);
        console.log(error);

        alert(error.code);
    }
});