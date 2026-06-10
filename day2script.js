let employees = [
    {
        name: "Praveen",
        role: "Frontend Developer",
        salary: 50000
    },
    {
        name: "Sai",
        role: "Backend Developer",
        salary: 60000
    },
    {
        name: "Sangeetha",
        role: "UI/UX Designer",
        salary: 45000
    }

    
];

function displayEmployees(){

    const container =
    document.getElementById("employeeContainer");

    container.innerHTML = "";

    console.clear();

    console.log(
        "===== EMPLOYEE MANAGEMENT SYSTEM ====="
    );

    employees.forEach((employee,index)=>{

        console.log("Employee:", employee);

        container.innerHTML += `
        <div class="employee-card">

            <h3>${employee.name}</h3>

            <p>
                Role:
                ${employee.role}
            </p>

            <p>
                Salary:
                ₹${employee.salary}
            </p>

            <button
                class="delete-btn"
                onclick="removeEmployee(${index})"
            >
                Delete
            </button>

        </div>
        `;
    });

    console.table(employees);
}

function addEmployee(){

    const name =
    document.getElementById("name").value;

    const role =
    document.getElementById("role").value;

    const salary =
    document.getElementById("salary").value;

    if(
        name === "" ||
        role === "" ||
        salary === ""
    ){
        alert("Please fill all fields");
        return;
    }

    employees.push({
        name:name,
        role:role,
        salary:Number(salary)
    });

    document.getElementById("name").value = "";
    document.getElementById("role").value = "";
    document.getElementById("salary").value = "";

    displayEmployees();
}

function removeEmployee(index){

    employees.splice(index,1);

    displayEmployees();
}

displayEmployees();