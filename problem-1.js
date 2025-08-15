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
