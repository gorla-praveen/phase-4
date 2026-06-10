const form = document.getElementById("studentForm");
const studentContainer = document.getElementById("studentContainer");
const successMessage = document.getElementById("successMessage");

let students =
JSON.parse(localStorage.getItem("students")) || [];

// Display Students
const displayStudents = () => {

    studentContainer.innerHTML = "";

    students.forEach((student, index) => {

        studentContainer.innerHTML += `
        <div class="student-card">

            <h3>${student.name}</h3>

            <p><strong>Email:</strong> ${student.email}</p>

            <p><strong>Mobile:</strong> ${student.mobile}</p>

            <button onclick="deleteStudent(${index})">
                Delete
            </button>

        </div>
        `;
    });

    console.table(students);
};

// Delete Student
const deleteStudent = (index) => {

    students.splice(index, 1);

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    displayStudents();
};

// Form Submit Event
form.addEventListener("submit", (e) => {

    e.preventDefault();

    // Inputs
    const name =
    document.getElementById("name").value.trim();

    const email =
    document.getElementById("email").value.trim();

    const password =
    document.getElementById("password").value.trim();

    const mobile =
    document.getElementById("mobile").value.trim();

    // Error Elements
    const nameError =
    document.getElementById("nameError");

    const emailError =
    document.getElementById("emailError");

    const passwordError =
    document.getElementById("passwordError");

    const mobileError =
    document.getElementById("mobileError");

    // Clear Old Errors
    nameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    mobileError.textContent = "";
    successMessage.textContent = "";

    let isValid = true;

    // Name Validation
    if(name === ""){
        nameError.textContent =
        "Name is required";
        isValid = false;
    }

    // Email Validation
    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){
        emailError.textContent =
        "Enter valid email";
        isValid = false;
    }

    // Password Validation
    if(password.length < 6){
        passwordError.textContent =
        "Password must be at least 6 characters";
        isValid = false;
    }

    // Mobile Validation
    const mobilePattern =
    /^[0-9]{10}$/;

    if(!mobilePattern.test(mobile)){
        mobileError.textContent =
        "Enter valid 10-digit mobile number";
        isValid = false;
    }

    if(!isValid){
        return;
    }

    // Student Object
    const newStudent = {
        name,
        email,
        password,
        mobile
    };

    // Add Student
    students.push(newStudent);

    // Save to Local Storage
    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    // Success Message
    successMessage.textContent =
    "Student Registered Successfully!";

    // Console Output
    console.log("Student Added:", newStudent);

    // Reset Form
    form.reset();

    // Refresh UI
    displayStudents();
});

// Initial Load
displayStudents();