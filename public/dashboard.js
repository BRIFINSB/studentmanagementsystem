
let studentsList = JSON.parse(localStorage.getItem("students_database")) || [
    { name: "Jane Cooper", roll: "113124UG03025", dept: "Computer Science", email: "jane@gmail.com" },
    { name: "BRIFIN SB", roll: "113124UG03021", dept: "A/CSE", email: "brifinsb@gmail.com" }
];

document.addEventListener("DOMContentLoaded", () => {
    updateDashboardUI();
});

function addStudent() {
   
    let nameInput = document.getElementById("stud-name");
    let rollInput = document.getElementById("stud-roll");
    let classInput = document.getElementById("stud-class");
    let emailInput = document.getElementById("stud-email");


    if (!nameInput || !rollInput || !classInput || !emailInput) {
        alert("System design binding mismatch error! Please check form field element IDs.");
        return;
    }

    let nameVal = nameInput.value.trim();
    let rollVal = rollInput.value.trim();
    let classVal = classInput.value.trim();
    let emailVal = emailInput.value.trim();

    if (!nameVal || !rollVal || !classVal || !emailVal) {
        alert("Please fill out all technical input fields!");
        return;
    }

    let newStudent = {
        name: nameVal,
        roll: rollVal,
        dept: classVal,
        email: emailVal
    };

    studentsList.push(newStudent);
    saveToLocalStorage();
    updateDashboardUI();

    
    nameInput.value = "";
    rollInput.value = "";
    classInput.value = "";
    emailInput.value = "";
}

function deleteStudent(index) {
    studentsList.splice(index, 1);
    saveToLocalStorage();
    updateDashboardUI();
}

function updateDashboardUI() {
    let tbody = document.getElementById("student-table-body");
    if (!tbody) return;
    
    tbody.innerHTML = "";

    studentsList.forEach((student, index) => {
        let rowHtml = `
            <tr>
                <td style="font-weight: 600; color: #1e293b; white-space: nowrap !important;">${student.name}</td>
                <td style="font-weight: 500; white-space: nowrap !important;">${student.roll}</td>
                <td style="white-space: nowrap !important;">${student.dept}</td>
                <td style="color: #64748b; white-space: nowrap !important;">${student.email}</td>
                <td style="text-align: center; white-space: nowrap !important;">
                    <button class="delete-record-btn" onclick="deleteStudent(${index})">Delete</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += rowHtml;
    });

    let countBadge = document.getElementById("total-students-count");
    if (countBadge) {
        countBadge.innerText = studentsList.length;
    }
}

function addAttendance() {

    const nameInput = document.getElementById("studentName");
    const name = nameInput.value.trim().toLowerCase();

    if (!name) {
        alert("Enter Student Name");
        return;
    }

    const rows = document.querySelectorAll("#attendance-list tbody tr");

    let found = false;

    rows.forEach(row => {

        const tableName = row.cells[1].textContent.trim().toLowerCase();

        if (tableName === name) {

            let present = row.cells[3].textContent;
            let absent = row.cells[4].textContent;

            present = (present === "-" || present === "") ? 0 : parseInt(present);
            absent = (absent === "-" || absent === "") ? 0 : parseInt(absent);

            // increase present
            present++;

            row.cells[3].textContent = present;

            // calculate %
            const total = present + absent;
            row.cells[5].textContent = total === 0 ? "0%" : Math.round((present / total) * 100) + "%";

            found = true;
        }
    });

    if (!found) {
        alert("Student not found in Student Directory / Attendance Table");
    }

    nameInput.value = "";
}


function updateAbsent(id, value) {

  students = students.map(student => {

    if(student.id === id) {
      student.absent = Number(value);
    }

    return student;
  }
}{ saveStudents();

  updateAttendancePage();
}




function updateCGPA(id, value) {

  students = students.map(student => {

    if(student.id === id) {
      student.cgpa = Number(value);
    }

    return student;
  });

  saveStudents();

  updateCGPAPage();
}
