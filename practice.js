let text = "This is my kingdom kong";

let op = text.split(); // Change to one array
op =text.split(""); // Turn every character to array
op =text.split(" "); // Turn every word to array



let op2 = op.join(); //turned array to string
op2 = op.join(""); //remove whitespace or comma || Remove empty array
op2 = op.join(" "); //Add whitespace aroun word || Keep empty array

text = "  h e llo wor   ld";
op = text.split(" ");
op2= op.join("");


//console.log(op);
//console.log(op2);
let finalScore = 0;
for(let mark of marks){
    finalScore = finalScore + mark;
  }

let marks = [56,43,56];