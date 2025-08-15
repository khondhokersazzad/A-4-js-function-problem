//-----------------------------------Code_-----------------------------

function totalFine( fare ) {
  if(fare <= 0 || fare === 0){
    return "Invalid";
  }else if(typeof fare == "number"){
    return fare + fare * (20/100) + 30;
  }
  else{
    return "Invalid";
  }
}

function  onlyCharacter( str ) {
  if(typeof str === "string"){
    let character = str.split(" ");
    let result = character.join("");
    return result.toUpperCase();
  }
  else{
    return "Invalid";
  }
}

function  bestTeam( player1, player2 ) {
  let fairplay1 = player1.foul + player1.cardY + player1.cardR;  
  let fairplay2 = player2.foul + player2.cardY + player2.cardR;  

  if(typeof player1 === "object" && typeof player2 === "object" ){
    if(fairplay1 > fairplay2){
      return player2.name;
    }
    else if (fairplay1 === fairplay2){
      return "Tie";
    }
    else{
      return player1.name;
    }
  }
  else{
    return "Invalid";
  }

}

function  isSame(arr1 , arr2 ) {
  if(Array.isArray(arr1) == true && Array.isArray(arr2) == true){

    if(arr1.length !== arr2.length ){
      return false;
    }
    
      for (let i=0; i < arr1.length && i < arr2.length; i++){
        if(arr1[i] !== arr2[i]){
          return false;
        }
      }
      return true;
    
  }
  else{
    return "Invalid";
  }
}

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




























//-------------------------Output--------Function

console.log('First Problem Output', totalFine( 200 ));
console.log('First Problem Output', totalFine( 0 ));
console.log('First Problem Output', totalFine( 50 ));
console.log('First Problem Output', totalFine( 552 ));
console.log('First Problem Output', totalFine( -35 ));
console.log('First Problem Output', totalFine( "65" ));
console.log('First Problem Output', totalFine( "Gorib tai ticket katinai" ));
//----------------2nd Problem Output------------------------

console.log('second Problem Output', onlyCharacter("  h e llo wor   ld"));
console.log('second Problem Output', onlyCharacter("Cy   bar- At  tac k  "));
console.log('second Problem Output', onlyCharacter(" ha ck m e 1 @ru.c  n  "));
console.log('second Problem Output', onlyCharacter("Serv er : : Do wn"));
console.log('second Problem Output', onlyCharacter(["hack", "me"]));
console.log('second Problem Output', onlyCharacter(true));

//---------------------3rd Problem Output ---------------------------------

console.log('Third Problem Output', bestTeam({ name: "Brazil", foul: 5, cardY: 1, cardR: 0 },
{ name: "Argentina", foul: 7, cardY: 0, cardR: 0 }));
console.log('Third Problem Output', bestTeam({ name: "Germany", foul: 12, cardY: 0, cardR: 0 },
{ name: "Sweden", foul: 7, cardY: 4, cardR: 1 }));
console.log('Third Problem Output', bestTeam({ name: "Germany", foul: 10, cardY: 1, cardR: 1 },
{ name: "France", foul: 10, cardY: 2, cardR: 1 }));
console.log('Third Problem Output', bestTeam({ name: "Germany", foul: 10, cardY: 1, cardR: 1 },"France"));
//---------------------Fourth Problem Output-------------------------------

console.log('Fourth Problem Output', isSame([1, 2, 3] , [1 , 2 , 3]));
console.log('Fourth Problem Output', isSame([34 , 5 ,7 ,9 ], [ 34 , 5 , 7 ]));
console.log('Fourth Problem Output', isSame([1, undefined , 3] , [1,null ,3]));
console.log('Fourth Problem Output', isSame([1 , 4 , 5], [1 , 4 , 5]));
console.log('Fourth Problem Output', isSame([1 , "4" , 4] ,[1 , 4  , 4]));
console.log('Fourth Problem Output', isSame([2 , 5 , 6] ,256));
console.log('Fourth Problem Output', isSame({data: [2 , 5 , 6] } , [2 , 5 , 6]));

//--------------------------Fifth Problem----------------------------------------

console.log('Fifth Problem Output', resultReport([]));
console.log('Fifth Problem Output', resultReport([98, 87, 67, 91, 92, 33, 87]));
console.log('Fifth Problem Output', resultReport([99, 87, 67, 12 ,87]));
console.log('Fifth Problem Output', resultReport([99]));
console.log('Fifth Problem Output', resultReport(100));
