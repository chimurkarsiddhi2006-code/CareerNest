import { db }
    from "./firebase.js";

import {
    doc,
    getDoc
}
    from
    "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const detail =
    document.getElementById(
        "detail"
    );

const params =
    new URLSearchParams(
        window.location.search
    );

const id =
    params.get(
        "id"
    );

async function loadJob() {

    try {

        if (!id) {

            detail.innerHTML =

                "<h2>Job Not Found</h2>";

            return;

        }

        const snap =

            await getDoc(

                doc(
                    db,
                    "jobs",
                    id
                )

            );

        if (

            !snap.exists()

        ) {

            detail.innerHTML =

                "<h2>Job Not Found</h2>";

            return;

        }

        const job =

            snap.data();

        detail.innerHTML = `

<h2>

${job.title}

</h2>

<p>

Company:
${job.company}

</p>

<p>

Salary:
${job.salary}

</p>

<p>

Location:
${job.location}

</p>

<p>

${job.description || "No description"}

</p>

<button
id="applyBtn">

Apply Now

</button>

`;

        document
            .getElementById("applyBtn")
            .addEventListener("click", () => {

                console.log("Job ID:", id);
                console.log("Job Title:", job.title);

                localStorage.setItem("jobId", id);
                localStorage.setItem("jobTitle", job.title);

                console.log("Saved Job Title:", localStorage.getItem("jobTitle"));
                window.location = "apply.html";

            });
    }

    catch (error) {

        console.log(
            error
        );

        detail.innerHTML =

            "<h2>Error Loading Job</h2>";

    }

}

loadJob();
