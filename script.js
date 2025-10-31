document.addEventListener("DOMContentLoaded", loadJobs);

const addBtn = document.getElementById("addBtn");
const jobList = document.getElementById("jobList");

addBtn.addEventListener("click", addJob);

function addJob() {
    const company = document.getElementById("company").value;
    const position = document.getElementById("position").value;
    const date = document.getElementById("date").value;
    const status = document.getElementById("status").value;

    if (!company || !position || !date) {
        alert("Please fill in all fields!");
        return;
    }

    const job = { company, position, date, status };
    const jobs = getJobs();
    jobs.push(job);
    localStorage.setItem("jobs", JSON.stringify(jobs));

    displayJob(job);
    clearForm();
}

function getJobs() {
    return JSON.parse(localStorage.getItem("jobs")) || [];
}

function loadJobs() {
    const jobs = getJobs();
    jobs.forEach(displayJob);
}

function displayJob(job) {
    const row = document.createElement("tr");
    row.innerHTML = `
        <td>${job.company}</td>
        <td>${job.position}</td>
        <td>${job.date}</td>
        <td>${job.status}</td>
        <td><button class="deleteBtn">Delete</button></td>
    `;
    jobList.appendChild(row);

    row.querySelector(".deleteBtn").addEventListener("click", () => {
        deleteJob(job, row);
    });
}

function deleteJob(job, row) {
    let jobs = getJobs();
    jobs = jobs.filter(j => !(j.company === job.company && j.position === job.position && j.date === job.date));
    localStorage.setItem("jobs", JSON.stringify(jobs));
    row.remove();
}

function clearForm() {
    document.getElementById("company").value = "";
    document.getElementById("position").value = "";
    document.getElementById("date").value = "";
    document.getElementById("status").value = "Applied";
}
