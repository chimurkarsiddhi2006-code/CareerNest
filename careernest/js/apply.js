import { db } from "./firebase.js";

import {
    collection,
    addDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

emailjs.init("Z7pBKL4uAFBKsGFar");

const form = document.getElementById("applyForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    try {

        const name = document.getElementById("name").value;

        const email = document.getElementById("email").value;

        const resume = document.getElementById("resume").files[0];

        await addDoc(collection(db, "applications"), {

            name: name,

            email: email,

            jobId: localStorage.getItem("jobId"),

            jobTitle: localStorage.getItem("jobTitle"),

            resume: resume ? resume.name : "No Resume",

            status: "Applied"

        });

        await emailjs.send(
            "service_72z7vmn",
            "template_608x7ge",
            {
                to_name: name,
                to_email: email,
                message: "Your application has been submitted successfully. Thank you for applying through CareerNest."
            }
        );

        alert("Application Submitted Successfully!");

        window.location.href = "candidate.html";

    } catch (error) {

        console.error(error);

        alert(error.message);

    }

});