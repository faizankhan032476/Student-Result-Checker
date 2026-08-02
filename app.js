const students = [
    {
        roll: "101",
        name: "Ali",
        class: "10th",
        total: 500,
        obtained: 455
    },
    {
        roll: "102",
        name: "Ahmed",
        class: "10th",
        total: 500,
        obtained: 390
    },
    {
        roll: "103",
        name: "Faizan",
        class: "10th",
        total: 500,
        obtained: 470
    },
    {
        roll: "104",
        name: "Usman",
        class: "10th",
        total: 500,
        obtained: 280
    },
    {
        roll: "105",
        name: "Ali Raza",
        class: "10th",
        total: 500,
        obtained: 120
    }
];

function checkResult() {

    let roll = document.getElementById("roll").value.trim();

    let student = students.find( function (item) {
    return item.roll === roll;
});
console.log(roll);
console.log(student);

    let result = document.getElementById("result");

    if (!student) {
        result.innerHTML = "<h2 style='color:red'>Student Not Found</h2>";
        return;
    }

    let percentage = (student.obtained / student.total) * 100;

    let grade = "";
    let status = "";

    if (percentage >= 80) {
        grade = "A+";
    } else if (percentage >= 70) {
        grade = "A";
    } else if (percentage >= 60) {
        grade = "B";
    } else if (percentage >= 50) {
        grade = "C";
    } else if (percentage >= 40) {
        grade = "D";
    } else {
        grade = "F";
    }

    status = percentage >= 40 ? "PASS" : "FAIL";

    result.innerHTML = `
        <h2>Student Result</h2>
        <p><b>Name:</b> ${student.name}</p>
        <p><b>Roll No:</b> ${student.roll}</p>
        <p><b>Class:</b> ${student.class}</p>
        <p><b>Total Marks:</b> ${student.total}</p>
        <p><b>Obtained Marks:</b> ${student.obtained}</p>
        <p><b>Percentage:</b> ${percentage.toFixed(2)}%</p>
        <p><b>Grade:</b> ${grade}</p>
        <p><b>Status:</b><span style="color:${status === "FAIL" ? "red" : "green"}">
            ${status}
        </span> </p>
    `;
}