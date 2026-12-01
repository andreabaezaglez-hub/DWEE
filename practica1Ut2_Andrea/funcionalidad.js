"use strict"

{

    let botonCrear = document.querySelector('.createButtons');
    let botonReiniciar = document.querySelector('.reset');
    let inputBtn = document.querySelector(".inputNButtons");

    let randomNum = (min, max) => {
        return Math.floor(Math.random() * (max - min) + min);
    };



    botonCrear.addEventListener("click", function (e) {
        let num = 0;

        if (parseInt(inputBtn.value) > 0) {
            num = parseInt(inputBtn.value);



            for (let i = 0; i < num; i++) {

                let r = randomNum(0, 256);
                let g = randomNum(0, 256);
                let b = randomNum(0, 256);

                let btnColor = document.createElement("button");
                btnColor.setAttribute("id", "idColor");
                btnColor.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
                btnColor.setAttribute("value", `rgb(${r}, ${g}, ${b})`);
                btnColor.textContent = `rgb(${r}, ${g}, ${b})`;
                document.body.insertBefore(btnColor, botonReiniciar);

                btnColor.addEventListener("click", (evento) => {

                    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
                });

            };






        };
    });

    botonReiniciar.addEventListener("click", function (e) {
        let r = randomNum(0, 256);
        let g = randomNum(0, 256);
        let b = randomNum(0, 256);

        document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;

        document.querySelectorAll("#idColor").forEach((btn)=>{
            btn.remove();
        })
    });
}