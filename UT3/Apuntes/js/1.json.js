"use strict"
{
    let str = "HOLA CARACOLA";
    let strJson = JSON.stringify(str);
    console.log(str);
    console.log(strJson);

    let informacionOriginal = JSON.parse(strJson);
    console.log(informacionOriginal);


    let miArray = new Array ();
    miArray[0] = "hola mundo";
    miArray[1] = "hola galaxia";

    let miArrayJson = JSON.stringify(miArray);
    console.log(miArray);
    console.log(miArrayJson);

    informacionOriginal = JSON.parse (miArrayJson);
    console.log(informacionOriginal);

    let miOL ={
        nombre: "Juan",
        edad: 20,
        dni: "29123456J"
    }
    let miOLJSON = JSON.stringify(miOL);
    console.log(miOL);
    console.log(miOLJSON);

    informacionOriginal = JSON.parse (miOLJSON);
    console.log(informacionOriginal);

    let miArratOL = new Array();
    miArratOL.push(miOL);
    let miOL2 ={
        nombre: "Jacobo",
        edad: 28,
        dni: "30123456J"
    }

    miArratOL.push(miOL2);
    let miArratOLJson = JSON.stringify(miArratOL)
    console.log(miArratOL);
    console.log(miArratOLJson);

    informacionOriginal = JSON.parse(miArratOLJson);
    console.log(informacionOriginal);

}