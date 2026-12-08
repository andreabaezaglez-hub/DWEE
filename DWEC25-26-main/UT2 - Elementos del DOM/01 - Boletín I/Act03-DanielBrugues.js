"use strict"

const TAMANO_TABLA = 10;

const tabla = document.createElement("table");
tabla.style = "margin: 10px; border: 5px solid red; padding: 5px";
document.body.append(tabla);

let contador = 1;
for (let index = 0; index < TAMANO_TABLA; index++) {
    const fila = document.createElement("tr");
    fila.style = "text-align: center";

    for (let index = 0; index < TAMANO_TABLA; index++) {
        const elemento = document.createElement("td");
        const checkbox = document.createElement("input");
        checkbox.setAttribute("type", "checkbox");
        checkbox.setAttribute("label", contador);
        checkbox.setAttribute("value", Math.round(Math.random() * 101 + 100));
        checkbox.addEventListener('change', function() {
            const checkboxLabel = checkbox.getAttribute("label");
            this.checked ? console.log("check" + checkboxLabel + " marcado") : console.log("check" + checkboxLabel + " desmarcado")
        });

        elemento.append(checkbox);
        fila.append(elemento);
        contador++;
    }

    tabla.append(fila);
}

/** Marca todos los checkbox de la tabla. */
function marcarTodos() {
    const filas = tabla.querySelectorAll("tr");

    filas.forEach(fila => {
        const elementos = fila.querySelectorAll("td");
        elementos.forEach(elemento => {
            elemento.firstChild.checked = true;
        });
    });

    document.body.removeChild(tabla);
    document.body.appendChild(tabla);
}

/** Desmarca todos los checkbox de la tabla. */
function desmarcarTodos() {
    const filas = tabla.querySelectorAll("tr");

    filas.forEach(fila => {
        const elementos = fila.querySelectorAll("td");
        elementos.forEach(elemento => {
            elemento.firstChild.checked = false;
        });
    });

    document.body.removeChild(tabla);
    document.body.appendChild(tabla);
}

let ampliado = false;
function ampliarChecksPares() {
    if (!ampliado) {
        const filas = tabla.querySelectorAll("tr");

        filas.forEach(fila => {
            const elementos = fila.querySelectorAll("td");
            elementos.forEach(elemento => {
                const label = document.createElement("label");
                label.textContent = Number(elemento.firstChild.getAttribute("value")) % 2 === 0 ? 
                    elemento.firstChild.getAttribute("value") : 
                    label.textContent = "----";
                    
                elemento.appendChild(label);
            });
        });

        ampliado = true;
    }
}

function restaurarTamanoOriginal() {
    if (ampliado) {
        const filas = tabla.querySelectorAll("tr");

        filas.forEach(fila => {
            const elementos = fila.querySelectorAll("td");
            elementos.forEach(elemento => {
                if (elemento.lastChild.nodeName === "LABEL") 
                    elemento.removeChild(elemento.lastChild);
            });
        });

        ampliado = false;
    }
}