import { classObj } from "./data.js";

// 1
function printName() {
  return classObj.name;
}
console.log(printName())

// 2
function teachersName() {
  return classObj.teacherName;
}
console.log(teachersName())

// 3
function studentsName() {
  return classObj.students.map((s) => s.name)
}
console.log(studentsName())

// 4
function studentsID() {
  return classObj.students.map((s) => s.id)
}
console.log(studentsID("Ravi"))

function getStudent(studentName) {
  return classObj.students.find((s) => s.name === studentName);
}

// 5
function subName(studentName) {
  const student = getStudent(studentName)
  return student.marks.map((m) => m.subject);
}
console.log(subName("Ravi"));

// 6
function marks(studentName) {
  const student = getStudent(studentName)
  return student.marks.map((m) => m.mark);
}
console.log(marks("Ravi"));

// 7
function avg(studentName) {
  const student = getStudent(studentName)
  const sum = student.marks.reduce((acc, m) => acc + m.mark, 0);
  const average = sum / student.marks.length;
  return average;
}
console.log(avg("Ravi"))

// 8
function total(studentName) {
  const student = getStudent(studentName)
  const sum = student.marks.reduce((acc, m) => acc + m.mark, 0);
  return sum;
}
console.log(total("Ravi"))

// 9
function averageMarks(subject) {
  let total = 0;
  let count = 0;
  classObj.students.forEach(student => {
      let markObj = student.marks.find(m => m.subject === subject);
      if (markObj) {
          total += markObj.mark;
          count++;
      }
  });
 return count>0?total/count:0;
}
console.log(averageMarks("Maths"))

// 10
export function totalMark(subject) {
  let total = 0;
  classObj.students.forEach((student) => {
    let submark = student.marks.find((m) => m.subject === subject);
    if (submark) {
      total += submark.mark;
    }
  });
  return total;
}
console.log(totalMark("Maths"))

