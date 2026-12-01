window.addEventListener("DOMContentLoaded", () => {

    const elementos = document.querySelectorAll(".animar");

    elementos.forEach((elemento, index) => {

        setTimeout(() => {

            elemento.classList.add("aparecer");

        }, index * 300);

    });

});