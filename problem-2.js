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