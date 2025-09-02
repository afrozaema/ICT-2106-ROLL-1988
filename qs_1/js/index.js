let students = [
    { name: "A", marks: 85 },
    { name: "B", marks: 42 },
    { name: "C", marks: 73 },
    { name: "D", marks: 55 },
    { name: "E", marks: 28 }
  ];
  
 
  let gradedStudents = students.map(student => {
    let grade;
  
    if (student.marks >= 80) grade = "A";
    else if (student.marks >= 60) grade = "B";
    else if (student.marks >= 50) grade = "C";
    else if (student.marks >= 35) grade = "D";
    else grade = "F";
  
    return {
      ...student,
      grade: grade
    };
  });
  
  
  let tableBody = document.querySelector("#studentsTable tbody");
  
  let rows = gradedStudents.map(student => {
    return `<tr class="grade-${student.grade}">
      <td>${student.name}</td>
      <td>${student.marks}</td>
      <td>${student.grade}</td>
    </tr>`;
  });
  
  tableBody.innerHTML = rows.join("");
  