function  resultReport( marks ) {
  let totalScore = 0;
  let finalScore = 0;
  let pass = 0;
  let fail = 0;
 if(Array.isArray(marks) == true){
  for(let i = 0; i < marks.length; i++){
    totalScore = totalScore + marks[i];
    finalScore = Math.round(totalScore / marks.length);
    if( marks[i] >= 40 ){
      pass =  pass + 1;
      
    }
    else{
      fail = fail + 1;
    }
  }
  return {finalScore,pass,fail};
 }
 else {
  return "Invalid";
 }
}
console.log(resultReport([5,60,55,80,53,9]));   
