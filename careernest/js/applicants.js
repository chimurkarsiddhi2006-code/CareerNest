import { db } from "./firebase.js";

import {
    collection,
    query,
    where,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const applicantsBox = document.getElementById("applicants");

const jobId = localStorage.getItem("selectedJob");

async function loadApplicants() {

    try {

        const q = query(
            collection(db, "applications"),
            where("jobId", "==", jobId)
        );

        const snapshot = await getDocs(q);

        applicantsBox.innerHTML = "";

        if (snapshot.empty) {

            applicantsBox.innerHTML = `
                <div class="card empty-card">
                    <h2>No Applicants Yet</h2>
                    <p>No one has applied for this job.</p>
                </div>
            `;

            return;
        }

        snapshot.forEach((doc) => {

            const applicant = doc.data();

            applicantsBox.innerHTML += `
                <div class="card">
                    <h2>${applicant.name}</h2>

                    <p><strong>Email:</strong> ${applicant.email || "Not Provided"}</p>

                    <p><strong>Resume:</strong> ${applicant.resume}</p>

                    <p><strong>Status:</strong> ${applicant.status}</p>
                </div>
            `;

        });

    }

    catch (error) {

        console.error(error);

        applicantsBox.innerHTML = `
            <div class="card empty-card">
                <h2>Error Loading Applicants</h2>
                <p>${error.message}</p>
            </div>
        `;

    }

}

loadApplicants();