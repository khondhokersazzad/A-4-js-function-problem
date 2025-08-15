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

console.log('Third Problem Output', bestTeam({ name: "Brazil", foul: 5, cardY: 1, cardR: 0 },
{ name: "Argentina", foul: 7, cardY: 0, cardR: 0 }));
