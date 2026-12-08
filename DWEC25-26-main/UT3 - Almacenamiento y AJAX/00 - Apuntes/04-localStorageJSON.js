"use strict"
{
    let myArray = [ "Gato", "Jirafa", "Rinoceronte" ];
    console.log(myArray);    
    localStorage.setItem("array", JSON.stringify(myArray));
    console.log(JSON.parse(localStorage.getItem("array")));
}