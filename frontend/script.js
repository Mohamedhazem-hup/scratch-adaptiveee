const studentsDB = [
  {id:1, name:"سارة", grade:"سادس", level:"مبتدئة", errors:0, attempts:0},
  {id:2, name:"مريم", grade:"سادس", level:"مبتدئة", errors:0, attempts:0},
  {id:3, name:"نور", grade:"سادس", level:"مبتدئة", errors:0, attempts:0}
];

let errors = 0;
let attempts = 0;
let level = "مبتدئة";

function renderStudentsTable() {
  const tbody = document.getElementById("studentsTableBody");
  tbody.innerHTML = "";
  studentsDB.forEach(student => {
    tbody.innerHTML += `
      <tr>
        <td>${student.id}</td>
        <td>${student.name}</td>
        <td>${student.grade}</td>
        <td>${student.level}</td>
        <td>${student.errors}</td>
        <td>${student.attempts}</td>
      </tr>
    `;
  });
}

renderStudentsTable();

function updatePanels() {
  document.getElementById("studentLevel").textContent = level;
  document.getElementById("errorCount").textContent = errors;
  document.getElementById("attemptCount").textContent = attempts;

  document.getElementById("tLevel").textContent = level;
  document.getElementById("tErrors").textContent = errors;
  document.getElementById("tAttempts").textContent = attempts;
}

async function makeMistake() {
  errors++;
  attempts++;

  const data = {
    studentName: studentsDB[0].name,
    mistake: "خطأ في المشروع",
    level: level,
    task: "مشروع Scratch"
  };

  const response = await fetch("http://127.0.0.1:5000/makeMistake", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(data)
  });

  const result = await response.json();
  document.getElementById("aiMessage").textContent = result.advice;

  studentsDB[0].errors = errors;
  studentsDB[0].attempts = attempts;
  studentsDB[0].level = "مبتدئة";
  updatePanels();
  renderStudentsTable();
}

async function completeProject() {
  attempts++;

  const data = {
    studentName: studentsDB[0].name,
    level: level,
    task: "مشروع Scratch"
  };

  const response = await fetch("http://127.0.0.1:5000/completeProject", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(data)
  });

  const result = await response.json();
  document.getElementById("aiMessage").textContent = result.recommendation;

  studentsDB[0].attempts = attempts;
  renderStudentsTable();
  updatePanels();
}