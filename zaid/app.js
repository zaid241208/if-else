// let name;
// let math;
// let eng;
// let phy;
// let urdu;
// let total_marks = 500;
// let obt_marks;

// name = prompt("Enter student Name")
// math = +prompt("Enter maths marks")
// eng = +prompt("Enter eng marks")
// phy = +prompt("Enter phy marks")
// urdu = +prompt("Enter urdu marks")


// obt_marks = math + eng + phy + urdu;

// let percentage = ((obt_marks/total_marks) *100).toFixed(2);

// document.getElementById("report").innerHTML = `
//     <p><strong>Name:</strong> ${name}</p>
//     <p><strong>Obtained Marks:</strong> ${obt_marks} / ${total_marks}</p>
//     <p><strong>Percentage:</strong> ${percentage}%</p>
// `;


let name = prompt("Enter student Name");
let math = +prompt("Enter maths marks");
let eng = +prompt("Enter eng marks");
let phy = +prompt("Enter phy marks");
let urdu = +prompt("Enter urdu marks");

let total_marks = 500;
let obt_marks = math + eng + phy + urdu;
let percentage = (obt_marks / total_marks) * 100;

document.writeln(`
<p><strong>Name:</strong> ${name}</p>
    <p><strong>Obtained Marks:</strong> ${obt_marks} / ${total_marks}</p>
    <p><strong>Percentage:</strong> ${percentage}%</p>
`);