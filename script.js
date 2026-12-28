
let candidates = JSON.parse(localStorage.getItem("candidates")) || [];

function saveData() {
    localStorage.setItem("candidates", JSON.stringify(candidates));
}

function showForm() {
    const form = document.getElementById("candidateForm");
    form.style.display = form.style.display === "none" ? "flex" : "none";
}

function addCandidate() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const skills = document.getElementById("skills").value.trim();
    const status = document.getElementById("status").value;

    if (!name || !email || !skills) {
        alert("Please fill all fields!");
        return;
    }

    candidates.push({ name, email, skills, status });

    saveData();
    renderCandidates();

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("skills").value = "";
    document.getElementById("candidateForm").style.display = "none";
}

function deleteCandidate(index) {
    candidates.splice(index, 1);
    saveData();
    renderCandidates();
}

function renderCandidates() {
    const list = document.getElementById("candidateList");
    const search = document.getElementById("search").value.toLowerCase();

    list.innerHTML = "";

    candidates.forEach((candidate, index) => {
        if (
            !candidate.name.toLowerCase().includes(search) &&
            !candidate.skills.toLowerCase().includes(search)
        ) return;

        const row = document.createElement("tr");

        [candidate.name, candidate.email, candidate.skills].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const statusCell = document.createElement("td");
        const status = document.createElement("span");
        status.className = "status";
        status.textContent = candidate.status;
        statusCell.appendChild(status);
        row.appendChild(statusCell);

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteCandidate(index);
        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        list.appendChild(row);
    });

    document.getElementById("total").textContent = candidates.length;
    document.getElementById("shortlisted").textContent =
        candidates.filter(c => c.status === "Shortlisted").length;
    document.getElementById("interviews").textContent =
        candidates.filter(c => c.status === "Interview").length;
    document.getElementById("selected").textContent =
        candidates.filter(c => c.status === "Selected").length;
}

renderCandidates();
