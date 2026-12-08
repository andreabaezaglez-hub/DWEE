"use strict"
{
    let userUrl = "http://localhost:3000/usuarios"
    let heroesUrl = "http://localhost:3000/heroes"

    let userRequest = new Request(userUrl);
    let heroesRequest = new Request(heroesUrl)

    const divButtons = document.querySelector("#idButtons");
    const divContent = document.querySelector("#idContent");

    // ----------

    let btnTask1 = document.createElement("input");
    btnTask1.setAttribute("type", "button");
    btnTask1.setAttribute("value", "LOAD IMAGES");
    btnTask1.setAttribute("class", "btn btn-info m-2");
    btnTask1.addEventListener("click", function (event) {
        fetch(userRequest)
        .then(response => response.json())
        .then(data => {
            data.forEach(element => {
                let img = document.createElement("img");
                img.setAttribute("src", element.foto);
                img.setAttribute("style", "height: 200px; width: auto");
                divContent.appendChild(img);

                divContent.appendChild(document.createElement("br"));
                divContent.appendChild(document.createElement("br"));
            });
        })
    });
    divButtons.appendChild(btnTask1);

    // ---

    let btnTask2 = document.createElement("input");
    btnTask2.setAttribute("type", "button");
    btnTask2.setAttribute("value", "ADD USER");
    btnTask2.setAttribute("class", "btn btn-info m-2");
    btnTask2.addEventListener("click", function () {
        fetch(userRequest, {
            method: "POST",
            body: JSON.stringify({
                id: "4",
                usuario: "Daniel",
                foto: "https://avatars.githubusercontent.com/u/169070905?v=4",
            })
        });
    });
    divButtons.appendChild(btnTask2);

    // ---

    let btnTask3 = document.createElement("input");
    btnTask3.setAttribute("type", "button");
    btnTask3.setAttribute("value", "MODIFY IMAGES");
    btnTask3.setAttribute("class", "btn btn-info m-2");
    btnTask3.addEventListener("click", function (e) {
        fetch(userRequest)
        .then(response => response.json())
        .then(data => {
            data.forEach(element => {
                fetch(new Request(`http://localhost:3000/usuarios/${element.id}`), {
                    method: "PATCH",
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        foto: data[0].foto,
                    })
                })
            });
        })
    })
    divButtons.appendChild(btnTask3);

    // ---

    let btnTask4 = document.createElement("input");
    btnTask4.setAttribute("type", "button");
    btnTask4.setAttribute("value", "MODIFY NAME");
    btnTask4.setAttribute("class", "btn btn-info m-2");
    btnTask4.addEventListener("click", function (e) {
        fetch(userRequest)
        .then(response => response.json())
        .then(data => {
            fetch(new Request(userUrl + "/4"), {
                method: "PATCH",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    usuario: data[3].usuario + " Brugués",
                })
            })
        })
    })
    divButtons.appendChild(btnTask4);

    // ---

    let btnTask5 = document.createElement("input");
    btnTask5.setAttribute("type", "button");
    btnTask5.setAttribute("value", "DELETE PROFE");
    btnTask5.setAttribute("class", "btn btn-info m-2");
    btnTask5.addEventListener("click", function (event) {
        fetch(new Request(`${userUrl}/${profesorSelect.value}`), {
            method: "DELETE",
        })
    });
    divButtons.appendChild(btnTask5);
    const profesorSelect = document.createElement("select");
    profesorSelect.setAttribute("id", "listadoProfes");
    fetch(userRequest)
    .then(response => response.json())
    .then(data => {
        data.forEach(element => {
            const option = document.createElement("option");
            option.textContent = `(${element.id}) ${element.usuario}`
            option.setAttribute("value", element.id);
            profesorSelect.appendChild(option);
        });
    })
    divButtons.appendChild(profesorSelect);

    // ---

    let btnTask6 = document.createElement("input");
    btnTask6.setAttribute("type", "button");
    btnTask6.setAttribute("value", "DELETE HERO");
    btnTask6.setAttribute("class", "btn btn-info m-2");
    btnTask6.addEventListener("click", function (event) {
        fetch(new Request(`${heroesUrl}/${heroesSelect.value}`), {
            method: "DELETE",
        })
    });
    divButtons.appendChild(btnTask6);
    const heroesSelect = document.createElement("select");
    heroesSelect.setAttribute("id", "listadoProfes");
    fetch(heroesRequest)
    .then(response => response.json())
    .then(data => {
        data.forEach(element => {
            const option = document.createElement("option");
            option.textContent = `${element.superhero}`
            option.setAttribute("value", element.id);
            heroesSelect.appendChild(option);
        });
    })
    divButtons.appendChild(heroesSelect);

    // ---

    let btnClean = document.createElement("input");
    btnClean.setAttribute("type", "button");
    btnClean.setAttribute("value", "Clean DOM");
    btnClean.setAttribute("class", "btn btn-danger m-2");
    btnClean.onclick = function (e) {         
        while (divContent.firstChild) {
            divContent.removeChild(divContent.firstChild);
        }; 
    };
    divButtons.appendChild(btnClean);
}