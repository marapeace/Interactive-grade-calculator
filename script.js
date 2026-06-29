function calculateGrade(score) {
    if (score >= 70) {
        return "A";
    } else if (score >= 60) {
        return "B";
    } else if (score >= 50) {
        return "C";
    } else if (score >= 45) {
        return "D";
    } else if (score >= 40) {
        return "E";
    } else {
        return "F";
    }
}

function validateScore(score) {
    if (score >= 0 && score <= 100) {
        return true;
    } else {
        return false;
    }
}

let input = prompt("Enter your score (0 - 100):");
let score = Number(input);
let result = document.getElementById("result");

if (validateScore(score)) {
    let grade = calculateGrade(score);
    
console.log(`Your score is ${score}. Your grade is ${grade}.`)
    //let display = document.createElement("p");
   // display.textContent = `Your score is ${score}. Your grade is ${grade}.`;
   // result.appendChild(display);

} else {
   // let display = document.createElement("p");
   // display.textContent = "Invalid score! Please enter a number between 0 and 100.";

    //result.appendChild(display);
    console.log("Invalid score! Please enter a number between 0 and 100.");

};