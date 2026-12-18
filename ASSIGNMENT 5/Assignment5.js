const students=[
    {
        id:1,
        name:"Rahul",
        email:"rahul@gmail.com",
        course:"MERN Stack",
        marks:85,
        city:"Pune",
        isActive:true,
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true, 
    },

    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false,
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true,   
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true,

    },    
];

//display all student records//
console.log("All student records");
console.log(students);

//. Display only the name, email and course of each student using the map() method.//
console.log("Students-name,email,course");

students.map((s)=>{console.log(s.name,s.email,s.course);
});

// 3. Display MERN Stack students

console.log("MERN Stack Students");

const mern=students.filter((s)=>s.course=="MERN Stack");
console.log(mern);

// 4. Display students having marks more than 75
console.log("students having marks more than 75");
const marks=students.filter((s)=>s.marks>75);
console.log(marks);


// 5. Find student whose ID is 3
console.log("Student whose id is 3");
const result=students.find((s)=>s.id == 3 );
console.log(result);

//6.Sort students by their marks in descending order using the sort() method.
console.log("6.Students Sorted by marks");
const sorted=[...students].sort((a,b)=>b.marks-a.marks);
console.log(sorted);


//7.Display the names of all students in uppercase using the map() method.
console.log("Student name in uppercase");
students.map((s)=>{
    console.log(s.name.toUpperCase());
});