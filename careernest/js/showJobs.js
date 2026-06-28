import { db }
    from "./firebase.js";

import {
    collection,
    getDocs
}
    from
    "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const jobsBox =
    document.getElementById("jobs");

const search =
    document.getElementById("search");

const filter =
    document.getElementById("filter");

let allJobs = [];

async function loadJobs() {

    try {

        const snap =

            await getDocs(

                collection(
                    db,
                    "jobs"
                )

            );

        allJobs = [];

        snap.forEach((doc) => {

            const job =

                doc.data();

            if (

                job.title

                &&

                job.company

                &&

                job.salary

                &&

                job.location

            ) {

                allJobs.push({

                    id: doc.id,

                    title: job.title,

                    company: job.company,

                    salary: job.salary,

                    location: job.location,

                    category:
                        job.category || "all"

                });

            }

        });

        renderJobs(
            allJobs
        );

    }

    catch (error) {

        console.log(error);

        jobsBox.innerHTML =

            "<h2>Error Loading Jobs</h2>";

    }

}

function renderJobs(data) {

    jobsBox.innerHTML = "";
    if (data.length === 0) {

        jobsBox.innerHTML = `

<div class="card empty">

<h2>

🔍 No Jobs Found

</h2>

<p>

Try changing search or category.

</p>

<button
onclick=
"window.location='jobs.html'">

View All Jobs

</button>

</div>

`;

        return;

    }


    data.forEach((job) => {

        jobsBox.innerHTML += `

<div class="card">

<h2>${job.title}</h2>

<p>Company: ${job.company}</p>

<p>Salary: ${job.salary}</p>

<p>Location: ${job.location}</p>

<button
onclick=
"window.location='job-detail.html?id=${job.id}'">

View Details

</button>

</div>

`;

    });

} function filterJobs() {

    const text = search.value.trim().toLowerCase();

    const selected = filter.value.trim().toLowerCase();

    const result = allJobs.filter((job) => {

        const title = (job.title || "").toLowerCase();

        const category = (job.category || "").trim().toLowerCase();

        console.log(job.title, "Category:", category);

        const matchSearch =
            text === "" || title.includes(text);

        const matchFilter =
            selected === "all" || category === selected;

        return matchSearch && matchFilter;

    });

    console.log(result);

    renderJobs(result);

}

search.addEventListener(
    "input",
    filterJobs
);

filter.addEventListener(
    "change",
    filterJobs
);

loadJobs();
