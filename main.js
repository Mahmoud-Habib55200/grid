

const employee1 = {
  name: "Mahmoud Habib",
  age: 30,
  position: "Software Engineer",
  salary: [5000 , 5500, 6000],
  address: {
    city: "Cairo",
    country: "Egypt",
  },
  isManager: true,
     skills: ["JavaScript", "React", "Node.js"],
     projects: ["Project A", "Project B"], 
};

const employee2 = {
     name: "Sara Ahmed",
     age: 28,
     position: "UI/UX Designer",
     salary: 4500,
     address: {
     city: "Alexandria",
     country: "Egypt",
     },
     isManager: false,
      skills: ["Figma", "Adobe XD", "Sketch"],
      projects: ["Project C", "Project D"], 
}

const employee3 = {
     name: "Omar Ali",
     age: 35,
     position: "Project Manager",
     salary: 7000,
     address: {
     city: "Giza",
     country: "Egypt",
     },
     isManager: true,
      skills: ["Leadership", "Communication", "Agile"],
      projects: ["Project E", "Project F"],
}

const allEmployes = [employee1, employee2, employee3];
const employee1Salary = employee1.salary[0] + employee1.salary[1] + employee1.salary[2];
console.log(employee1Salary / allEmployes[0].salary.length);

console.log("Hi , My Name Is " , allEmployes[0].name , " " , "And I Am " , allEmployes[0].age , "Years Old" , " " , "I Work As A " , allEmployes[0].position , " " , "My Salary Is " , employee1Salary / allEmployes[0].salary.length , " " , "I Live In " , allEmployes[0].address.city , " " , allEmployes[0].address.country , " " , "And I Am A Manager" ,  allEmployes[0].isManager , " " , "My Skills Is " , allEmployes[0].skills.length , " " , "And My Projects Is " , allEmployes[0].projects.length); 
