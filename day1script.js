let students = [
    {
        name: "Praveen",
        math: 95,
        science: 92,
        english: 88,
        attendance: true
    },
    {
        name: "Rahul",
        math: 82,
        science: 78,
        english: 85,
        attendance: true
    },
    {
        name: "Sai",
        math: 65,
        science: 70,
        english: 60,
        attendance: false
    }
];

function renderStudents(){

    const container =
    document.getElementById("studentContainer");

    container.innerHTML = "";

    console.clear();
    console.log(
        "===== STUDENT RESULT MANAGEMENT ====="
    );

    students.forEach(student => {

        let total =
            student.math +
            student.science +
            student.english;

        let average =
            total / 3;

        let grade;
        let result;

        if(average >= 90){
            grade = "A";
            result = "Pass";
        }
        else if(average >= 75){
            grade = "B";
            result = "Pass";
        }
        else if(average >= 50){
            grade = "C";
            result = "Pass";
        }
        else{
            grade = "Fail";
            result = "Fail";
        }

        console.log("-------------------------");
        console.log("Name:", student.name);
        console.log("Total:", total);
        console.log("Average:", average.toFixed(2));
        console.log("Grade:", grade);
        console.log("Result:", result);

        container.innerHTML += `
        <div class="student-card">

            <h3>${student.name}</h3>

            <p>
                <strong>Total:</strong>
                ${total}
            </p>

            <p>
                <strong>Average:</strong>
                ${average.toFixed(2)}
            </p>

            <p>
                <strong>Grade:</strong>
                ${grade}
            </p>

            <p class="${result.toLowerCase()}">
                ${result}
            </p>

            <p>
                <strong>Attendance:</strong>
                ${
                    student.attendance
                    ? "Present"
                    : "Absent"
                }
            </p>

        </div>
        `;
    });

    console.table(
        students.map(student => ({
            Name: student.name,
            Math: student.math,
            Science: student.science,
            English: student.english,
            Attendance:
                student.attendance
                ? "Present"
                : "Absent"
        }))
    );
}

function addStudent(){

    const name =
    document.getElementById("name").value;

    const math =
    Number(
        document.getElementById("math").value
    );

    const science =
    Number(
        document.getElementById("science").value
    );

    const english =
    Number(
        document.getElementById("english").value
    );

    const attendance =
    document.getElementById("attendance")
    .value === "true";

    if(
        name === "" ||
        isNaN(math) ||
        isNaN(science) ||
        isNaN(english)
    ){
        alert("Please fill all fields");
        return;
    }

    students.push({
        name,
        math,
        science,
        english,
        attendance
    });

    document.getElementById("name").value = "";
    document.getElementById("math").value = "";
    document.getElementById("science").value = "";
    document.getElementById("english").value = "";

    renderStudents();
}

renderStudents();