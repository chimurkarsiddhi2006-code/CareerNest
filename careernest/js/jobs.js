import {db}

    from "./firebase.js";
import {collection,addDoc
}
from"https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
document.getElementById("post")
.addEventListener("click",

        async () => {


            const title =

                document
                    .getElementById("title")
                    .value;


            const company =

                document
                    .getElementById("company")
                    .value;


            const salary =

                document
                    .getElementById("salary")
                    .value;


            const location =

                document
                    .getElementById("location")
                    .value;


            const description =

                document
                    .getElementById("description")
                    .value;



            await addDoc(

                collection(
                    db,
                    "jobs"
                ),

                {

                    title,
                    company,
                    salary,
                    location,
                    description

                }

            );


            alert(
                "Job Posted"
            );


        });