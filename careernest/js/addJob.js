import { db } from "./firebase.js";
import { collection, addDoc }
  from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

document.getElementById("jobForm").addEventListener("submit", async (e) => {
  e.preventDefault(); // stop the page from reloading on submit

  const title = document.getElementById("title").value.trim();
  const company = document.getElementById("company").value.trim();
  const salary = document.getElementById("salary").value.trim();
  const location = document.getElementById("location").value.trim();
  const category = document.getElementById("category").value.trim(); // was missing
  const description = document.getElementById("description").value.trim();

  if (!title || !company || !salary || !location || !category) {
    alert("Please fill all required fields, including category.");
    return;
  }

  try {
    await addDoc(collection(db, "jobs"), {
      title,
      company,
      salary,
      location,
      category,
      description,
      createdAt: Date.now()
    });

    alert("Job Posted");
    document.getElementById("jobForm").reset();
  } catch (error) {
    console.log(error);
    alert("Failed to post job. Check console for details.");
  }
});