import { db } from "./firebase.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const box = document.getElementById("applications");

const current = localStorage.getItem("userEmail");

async function load() {

    try {

        box.innerHTML = "";

        const snap = await getDocs(collection(db, "applications"));

        let found = false;

        snap.forEach((doc) => {

            const app = doc.data();

            if (app.email === current) {

                found = true;

                box.innerHTML += `

    <div class="card">

        <h2>👤 ${app.name}</h2>

        <p>
            <strong>📧 Email</strong>
            <span>${app.email}</span>
        </p>

        <p>
            <strong>📄 Resume</strong>
            <span>${app.resume || "Not Uploaded"}</span>
        </p>

        <p>
            <strong>📌 Status</strong><br>
            <span class="status-badge">${app.status}</span>
        </p>

    </div>

    `;

            }
        });

        if (!found) {

            box.innerHTML = `

            <div class="card">

                <h2>No Applications Found</h2>

                <p>You haven't applied for any jobs yet.</p>

            </div>

            `;

        }

    }

    catch (error) {

        console.error(error);

        box.innerHTML = `

        <div class="card">

            <h2>Error Loading Applications</h2>

        </div>

        `;

    }

}

load();

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", () => {

        localStorage.clear();

        alert("Logged Out Successfully");

        window.location.href = "login.html";

    });

}