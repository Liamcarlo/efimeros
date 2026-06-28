const imagenes = [

"arrachera.salsa.roja.jpg",
"arrachera.salsa.verde.jpg",
"baguette.jpg",
"chilaquiles.rojos.jpg",
"chilaquiles.verdes.jpg",
"baguette.jpg",

];

let indice = 0;

const slide = document.getElementById("slide");

setInterval(() => {

    indice++;

    if(indice >= imagenes.length){
        indice = 0;
    }

    slide.src = imagenes[indice];

},3000);