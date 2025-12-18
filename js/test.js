   let SCOREALL=prompt("enter the score:");
    // let score = parseInt(SCOREALL);

 if(SCOREALL === "" ||SCOREALL === null) {
    alert("plese enter the score");
 }

    else{
        score =Number(SCOREALL);
    } 
if(score > 100){
    alert("INVALID SCORE");
}
else if(score >= 70) {
    alert("A");
}
else if(score >= 60) {
    alert("B");
}
else if(score >= 50) {
    alert("C");
}
else if(score >= 45) {
    alert("D");
}
else if( isNaN(score)) {
    alert("score miust be a number");
}
else {
    alert("F");
}