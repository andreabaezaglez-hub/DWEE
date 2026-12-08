"use strict"
{
    let persona = {
        nombre: 'Pepe',
        edad: 30,
        ciudad: "Cádiz"
    };

    console.log(persona);
    console.log(persona.nombre);

    persona.edad = 27;
    console.log(persona.edad);


    let animal = {
        tipo: "gato",
        patas: 4,
        tieneBigotes: true,
        dimensiones: {
            alto: 60,
            ancho: 30,
            largo: 80,
        },
        dieta: ["pescado", "pienso", "sobras"],
    };

    console.log(animal);
    animal.dimensiones.largo = 90;
    console.log(animal);

    
    let personaCompleta = {
        nombre: "Hugo",
        dni: "28123456T",
        edad: 19,
        ciudad: "Sevilla",
        pasatiempos: ["jugar a la consola", "javascript", "escuchar música"],
        contacto: {
            email: "hgutgar@g.educaand.es",
            telefono: 678912345,
            instagram: "hugo.gutierrez",
        },
        saludar() {
            console.log("Holaaaaaaaaa");
        },
        saludarCompleto() {
            console.log(`Hola, me llamo ${this.nombre} y tengo ${this.edad} años`);
        },
        decirEmail() {
            return this.contacto.email;
        },
    };

    personaCompleta.saludarCompleto();
    console.log(personaCompleta.decirEmail())


    /**
     * DESESTRUCTURACIÓN DE UN OBJETO LITERAL
     */

    const {nombre: n, dni: id, contacto: c} = personaCompleta;
    const {email: mail, telefono: tlfn, instagram: ig} = c;
    console.log(n);
    console.log(ig);


    /**
     * UNIÓN DE OBJETOS LITERALES POR REFERENCIA
     */

    let producto = {
        nombreProducto: "Lejía",
        precio: 2.99,
        marca: "Don Limpio",
    };

    let colores = {
        colorLiquido: "amarillo",
        colorRecipiente: "blanco",
        colorTapon: "azul",
    };

    let productoColor = {producto, colores};

    /**
     * UNIÓN DE OBJETOS LITERALES POR COPIA
     */

    productoColor = {...producto, ...colores};
}