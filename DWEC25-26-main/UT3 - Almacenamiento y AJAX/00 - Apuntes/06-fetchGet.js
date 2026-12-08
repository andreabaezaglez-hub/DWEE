"use strict"
{
    function insertarBreak() { document.body.appendChild(document.createElement("br")); }

    let boton1 = document.createElement("input");
    boton1.setAttribute("type", "button");
    boton1.setAttribute("value", "Btn 1: Get JSON");
    document.body.appendChild(boton1);

    let url = "https://jsonplaceholder.typicode.com/todos";
    let myRequest = new Request(url);
    boton1.addEventListener("click", (e) => {
        fetch(myRequest)
        .then(function (response) {
            if (response.ok) {
                return response.json();
            } else {
                console.log(response.ok);
                console.log(response.status);
            }
        })
        .then(function (jsonArray) {
            jsonArray.forEach(element => {
                let p = document.createElement("p");
                p.innerHTML = element.userId + " " + element.json.id + "<strong>" + json.title + "</strong>" + element.completed;
                document.body.appendChild(p);
            });
        })
        .catch(function (error) {
            console.log("ERROR: " + error);
        })
    });

    insertarBreak();

    let boton2 = document.createElement("input");
    boton2.setAttribute("type", "button");
    boton2.setAttribute("value", "Btn 2: Get 1 JSON");
    document.body.appendChild(boton2);

    let myValue = document.createElement("input");
    myValue.setAttribute("type", "number");
    document.body.appendChild(myValue);
}

/*
<p>Form 1:</p>
<form name="nFormulario1" id="idForm1" method="post" action="https://formsubmit.co/juan.pedro.bernal@iesmartinezm.es" class="cFormulario">
    <label for="idUserId">Your userID:</label>
    <input name="userId" type="text" id="idUserId" placeholder="type your userID" required>
    <br><br>

    <label for="idId">Your ID:</label>
    <input name="id" type="text" id="idId" placeholder="type your id" required>
    <br><br>

    <label for="idTitle">Your Title:</label>
    <input name="title" type="text" id="idTitle" placeholder="type your title" required>
    <br><br>
    
    <input type="submit" id="idBtnEnviar" value="Send">
</form>
<br><br>

<p>Form 2</p>
<form action="" class="cFormulario2" name="nFormulario2" id="idForm2" method="post">
    <input type="text" name="nNombre" id="">
    <button type="submit">Send</button>
</form>

const url="https://formsubmit.co/ajax/juan.pedro.bernal@iesmartinezm.es";
const formulario2 = document.querySelector(".cFormulario2");
*/