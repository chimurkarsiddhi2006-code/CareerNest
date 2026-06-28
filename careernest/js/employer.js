import { auth, db } from "./firebase.js";
import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
import {
    signOut
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
const jobsBox = document.getElementById("manageJobs");
const status = document.getElementById("candidateStatus");
const analytics = document.getElementById("analytics");

async function loadDashboard() {

    try {

        const jobs = await getDocs(collection(db, "jobs"));
        const apps = await getDocs(collection(db, "applications"));

        jobsBox.innerHTML = "";

        if (jobs.empty) {

            jobsBox.innerHTML = `
            <div class="card">
                <h2>No Jobs Posted</h2>
                <p>Click "Add Job" to post your first job.</p>
            </div>
            `;

        } else {

            jobs.forEach((doc) => {

                const job = doc.data();

                jobsBox.innerHTML += `
                <div class="card">

                    <h2>${job.title}</h2>

                    <p><strong>Company:</strong> ${job.company}</p>
<button onclick="viewApplicants('${doc.id}')">

View Applicants

</button>

                </div>
                `;

            });

        }

        status.innerHTML = `
        <h2>👥 Candidate Status</h2>

        <p>Total Applications: ${apps.size}</p>
        `;

        analytics.innerHTML = `
        <h2>📊 Analytics</h2>

        <p>Total Jobs: ${jobs.size}</p>

        <p>Total Applications: ${apps.size}</p>
        `;

    }

    catch (error) {

        console.error(error);

        jobsBox.innerHTML = `
        <div class="card">
            <h2>Error Loading Jobs</h2>
        </div>
        `;

        status.innerHTML = `
        <div class="card">
            <h2>Error</h2>
        </div>
        `;

        analytics.innerHTML = `
        <div class="card">
            <h2>Error</h2>
        </div>
        `;

    }

}
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", async () => {

        try {

            await signOut(auth);

            localStorage.clear();

            window.location.href = "login.html";

        } catch (error) {

            alert(error.message);

        }

    });

}
loadDashboard();
window.viewApplicants = function (jobId) {

    localStorage.setItem("selectedJob", jobId);

    window.location.href = "applicants.html";

}