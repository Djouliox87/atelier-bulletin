const studentName = "Billy"
const grades = [12, 8, 15, 17, 13]
console.log(studentName, grades.length);
for (let i = 0; i < grades.length; i++) {
    console.log(`${i +1} ${grades [i]}`); 
}
let sum = 0;
for(const grade of grades) {
    sum +=grade;
    console.log(`Total : ${sum}`);
}

const average = sum/grades.length;
console.log(`Moyenne : ${average}`);

let passeCount = 0;
for (let i = 0; i < grades.length; i++) {
    if(grades[i]>= 10){
        passeCount++
    }
    
}
console.log(passeCount)

let bestGrade = grades[0]
const array = [12, 8, 15, 17, 13]
for (let i = 0; i < array; i++) {
    
}
