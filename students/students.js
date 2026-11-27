let students = [

    {
        rollNo: 1,
        name: "Rahul Patil",
        mobile: "9000000001",
        cetScore: 95.5,
        interest: "Web Development"
    },

    {
        rollNo: 2,
        name: "Sneha Sharma",
        mobile: "9000000002",
        cetScore: 92.5,
        interest: "Data Science"
    },

    {
        rollNo: 3,
        name: "Amit Kumar",
        mobile: "9000000003",
        cetScore: 88.5,
        interest: "Artificial Intelligence"
    },

    {
        rollNo: 4,
        name: "Priya Deshmukh",
        mobile: "9000000004",
        cetScore: 90.0,
        interest: "Cyber Security"
    },

    {
        rollNo: 5,
        name: "Rohit Jadhav",
        mobile: "9000000005",
        cetScore: 85.5,
        interest: "Python Programming"
    },

    {
        rollNo: 6,
        name: "Neha Kulkarni",
        mobile: "9000000006",
        cetScore: 91.5,
        interest: "Machine Learning"
    },

    {
        rollNo: 7,
        name: "Akash More",
        mobile: "9000000007",
        cetScore: 87.0,
        interest: "Android Development"
    },

    {
        rollNo: 8,
        name: "Pooja Shinde",
        mobile: "9000000008",
        cetScore: 93.5,
        interest: "Cloud Computing"
    },

    {
        rollNo: 9,
        name: "Sagar Pawar",
        mobile: "9000000009",
        cetScore: 89.5,
        interest: "Database Management"
    },

    {
        rollNo: 10,
        name: "Anjali More",
        mobile: "9000000010",
        cetScore: 96.0,
        interest: "Software Development"
    }

];

let table = document.getElementById("studentData");

students.forEach(function(student) {

    let row = `
        <tr>
            <td>${student.rollNo}</td>
            <td>${student.name}</td>
            <td>${student.mobile}</td>
            <td>${student.cetScore}</td>
            <td>${student.interest}</td>
        </tr>
    `;

    table.innerHTML += row;

});