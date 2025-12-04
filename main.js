function killcount(counselors, jason){
  //given arr of arr
  // first arr has arr of consulers and IQ level
  //given int for Jason's IQ 
  // return conselor that can be outsmarted by Jason.
  //[["Chad", 2], ["Tommy", 9]] , 7 => ['Chad', 2]
  //check each arr IQ compare it to jason 
  //filter 
  // check if jason > conselor
  //return array
  
  let iQ = counselors.filter((x) => x[1] < jason).map((x)=> x[0])
  
  return iQ
}

console.log(killcount([['Chad',2],['Tom',9]], 7))// ['Chad', 2]