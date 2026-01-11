let students = [];
let editIndex = -1;

const studentForm = document.getElementById('studentForm');
const nameInput = document.getElementById('name');
const ageInput = document.getElementById('age');
const classInput = document.getElementById('Class');
const gradeInput = document.getElementById('grade');
const addBtn = document.getElementById('addBtn');
const studentList = document.getElementById('studentList');

studentForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = nameInput.value.trim();
    const age = parseInt(ageInput.value);
    const Class = classInput.value.trim();
    const grade = gradeInput.value.trim();
    
    if (name && age && Class && grade) {
        if (editIndex === -1) {
            // Add new student
            students.push({ name, age, Class, grade });
        } else {
            // Update existing student
            students[editIndex] = { name, age, Class, grade };
            editIndex = -1;
            addBtn.textContent = 'Add Student';
        }
        
        renderStudents();
        studentForm.reset();
    }
});

function renderStudents() {
    studentList.innerHTML = '';
    
    students.forEach((student, index) => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.Class}</td>
            <td>${student.grade}</td>
            <td>
                <button class="edit-btn" onclick="editStudent(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteStudent(${index})">Delete</button>
            </td>
        `;
        
        studentList.appendChild(row);
    });
}

function editStudent(index) {
    const student = students[index];
    nameInput.value = student.name;
    ageInput.value = student.age;
    classInput.value = student.Class;
    gradeInput.value = student.grade;
    editIndex = index;
    addBtn.textContent = 'Update Student';
}

function deleteStudent(index) {
    students.splice(index, 1);
    renderStudents();

}
