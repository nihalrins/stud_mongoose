const studentForm = document.getElementById('studentForm');
const studentList = document.getElementById('studentList');

// Add student
studentForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const student = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        age: document.getElementById('age').value,
        course: document.getElementById('course').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
    };

    const response = await fetch('/addstudents', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(student)
    });

    const data = await response.json();
    alert(data.message || 'Student added');
    studentForm.reset();
    getStudents();
});

// get students
async function getStudents() {
    const response = await fetch('/getstudents');
    const students = await response.json();
    displayStudents(students);
}

// display students


function displayStudents(students) {
    studentList.innerHTML = '';
    students.forEach(student => {
        studentList.innerHTML += `
        <tr>
        <td>${student.name}</td>
        <td>${student.email}</td>
        <td>${student.age}</td>
        <td>${student.course}</td>
        <td>${student.phone}</td>
        <td>${student.address || ''}</td>
        
        <td>
        <button onclick="editStudent('${student._id}')">Edit</button>
        <button onclick="deleteStudent('${student._id}')">Delete</button>
        </td>
        </tr>
        `;

    })
}
// Derlete stuidnet 


async function deleteStudent(id) {
    if (!confirm('Are you sure you want to delete this studnet? ')) {
        return;

    }
    const response = await fetch(`/deleteStudent/${id}`, {
        method: "DELETE"

    });

    const data = await response.json();
    alert(data.message);
    getStudents();
}


//  edit student 
async function editStudent(id) {
    const response = await fetch(`/updatestudent/${id}`);
    const student = await response.json();

    document.getElementById('name').value = student.name;
    document.getElementById('email').value = student.email;
    document.getElementById('age').value = student.age;
    document.getElementById('course').value = student.course;
    document.getElementById('phone').value = student.phone;
    document.getElementById('address').value = student.address;

    await fetch(`/deletestudent/${id}`, {
        method: "DELETE"
    });
    alert("Edit the details and click Add Student");
}

getStudents();