"use strict"
{
    // i > ignora mayusculas
    const r1 = /.a.o/;
    const r2 = new RegExp(".a.o", "i");

    console.log(r2.source); // .a.o
    console.log(r2.flags); // i

    console.log("---");

    // ---

    // Comprueba si incluye la flag "global"
    r2.flags.includes("g") ? console.log("G in") : console.log("G out");
    r2.global ? console.log("G in") : console.log("G out");

    // Comprueba si incluye la flag "ignoreCase"
    r2.flags.includes("i") ? console.log("G in") : console.log("G out");
    r2.ignoreCase ? console.log("I in") : console.log("I out");

    // Comprueba si incluye la flag "multiline"
    r2.flags.includes("m") ? console.log("M in") : console.log("M out");
    r2.multiline ? console.log("M in") : console.log("M out");

    // Comprueba si incluye la flag "unicode"
    r2.flags.includes("u") ? console.log("U in") : console.log("U out");
    r2.unicode ? console.log("U in") : console.log("U out");

    // Comprueba si incluye la flag "sticky"
    r2.flags.includes("y") ? console.log("Y in") : console.log("Y out");
    r2.sticky ? console.log("Y in") : console.log("Y out");

    console.log("---");

    // ---

    // Probar expresiones regulares
    /**
     * boolean regExp.test (string) -> Devuelve si hay coincidencia o no
     * array regExp.exec (string) -> Devuelve array con cada coincidencia
     * array str.match(regExp) -> Devuelve array con coincidencias
     */

    let r3 = new RegExp(/.a.o/, "i");
    r3.test("GATO"); // Verdadero
    r3.test("pATo"); // Verdadero
    r3.test("Perro"); // Falso

    // ^ -> Busca al principio de la cadena
    const regExp1 = new RegExp("^football");
    regExp1.test("rugby\nfootball"); // Falso

    const regExp2 = new RegExp("^football", "m");
    regExp2.test("rugby\nfootball"); // Verdadero

    console.log("---");

    // ---

    r3 = /😊./u;
    console.log(r3.test('😊ba')); // Verdadero

    r3 = /./; // Un carácter
    console.log(r3.test("ab")); // Verdadero
    console.log(r3.test("")); // Falso

    r3 = /^.$/; // Solo un carácter al principio
    console.log(r3.test("XX\nZ")); // Falso

    console.log("---");

    // ---

    const regExp3 = new RegExp("a", "y");
    regExp3.lastIndex = 0; // Por defecto
    console.log(regExp3.test("ba")); // Falso

    regExp3.lastIndex = 1;
    console.log(regExp3.test("ba")) // Verdadero

    const regExp4 = /foo/y;
    let myStr1 = "table footballfootbolin";
    regExp4.lastIndex = 6;
    console.log(regExp4.test(myStr1)); // Verdadero, mueve index a 9
    console.log(regExp4.test(myStr1)); // Falso, mueve index a 0

    console.log("--- CARÁCTERES ESPECIALES ---");

    // --- CARÁCTERES ESPECIALESS
    
    /**
     * . -> Cualquier carácter
     * \ -> Carácter de escape
     * ^ -> Principio de
     * $ -> Fin de búsqueda
     * | -> O lo de la izquierda o lo de la derecha
     * \n -> Salto de línea
     * \t -> Tabulador
     * \r -> Salto de carro
     * \f -> Fin de formulario
     * \s -> Espacio
     */

    let regExp5 = /^\s.\s$/i;
    console.log(regExp5.test(" X ")); // Verdadero

    let regExp6 = /^[aeiou]$/i;
    console.log(regExp6.test("ab")); // Falso

    let regExp7 = /^[^aeiou]$/i;
    console.log(regExp7.test("a")); // Falso

    let regExp8 = /casa|cama/i;
    console.log(regExp8.test("casa")); // Verdadero

    let regExp9 = /[^ca|ma]/i;
    console.log(regExp9.test("ca")); // Falso
    console.log(regExp9.test("ma")); // Falso
    console.log(regExp9.test("faa")); // Verdadero

    /**
     * () -> Conjunto de carácteres en secuencia
     * [] -> Cualquier carácter en él puede coincidir
     * [^] -> No puede existir ningún carácter en él
     * [a-z] -> Cualquier letra minúscula (sin acentos ni Ñ)
     * [0-9] (\d) -> Que haya números
     * [^0-9] (\D) -> Que no haya números
     * [a-zA-Z] -> Una letra
     * [0-9a-zA-Z] -> Que haya carácteres alfanuméricos
     */

    /**
     * \b -> Un texto con espacios o símbolos de puntuación al principio o al final
     * \B -> Lo contrario
     */

    let regExp10 = /fo\b/;
    console.log(regExp10.test("Esto es un párrafo de texto")); // Verdadero
    console.log(regExp10.test("El círculo es una forma")); // Falso
    
    let regExp11 = /\Bfo/;
    console.log(regExp11.test("Tengo focas")); // Falso
    console.log(regExp11.test("Esto es un párrafo")); // Verdadero

    // ---

    // * -> Un carácter que aparece 0 o más veces
    let regExp12 = /a*/;
    console.log(regExp12.test("")); // Verdadero
    let regExp13 = /ba*/;
    console.log(regExp13.test("bc")); // Falso

    // + -> Un carácter que aparece 1 o más veces
    let regExp14 = /a+/;
    console.log(regExp14.test("")); // Falso
    console.log(regExp14.test("a")); // Verdadero

    // ? -> El carácter puede aparecer o no
    let regExp15 = /disparos?/;
    console.log(regExp15.test("Escuché disparos en la habitación")); // Verdadero
    console.log(regExp15.test("Efectuó un disparo al sospechoso")); // Verdadero

    /**
     * {n} -> El carcter anterior aparece N veces
     * {n,} -> El carácter anterior aparece N o más veces
     * {n,m} -> El carácter anterior aparece entre N y M veces
     */
    let regExp16 = /x{3}/;
    console.log(regExp16.test("holaxx x")); // Verdadero
    let regExp17 = /x{3,}/;
    console.log(regExp17.test("holaxxxxxxxxxx xx")); // Verdadero
    let regExp18 = /x{3,5}$/;
    console.log(regExp18.test("holaxx")); // Falso
    let regExp19 = /^[0-9]{2}$/;
    console.log(regExp19.test(225)); // Falso

    let regExp20 = /[0-9]{8}[A-Z]/;
    console.log(regExp20.test("12345678N")); // Verdadero

    /**
     * (x)
     * (?:x)
     * (?=y)
     * x(?!y)
     */

    let str = "la ola de la playa tiene más sal que de costumbre";
    let regExp21 = /\b[a-z]{3}\b/gi;
    // console.log(regExp21.test(str)); // Verdadero
    console.log(regExp21.exec(str));

    console.log(str.match(regExp21)); // Devuelve array cono coincidencias
}