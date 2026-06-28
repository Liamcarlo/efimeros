console.log("menu.js cargado correctamente");
const menus = {

    entradas: `
        <div class="item">
            <div class="item-info">
                <span>Tapas Pomodoro</span>
                <span>$105</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Tapas Pesto</span>
                <span>$115</span>
            </div>
        </div>
    `,

    desayunos: `
        <div class="item">
            <div class="item-info">
                <span>Chilaquiles (Verdes / Rojos)</span>
                <span>$140</span>
            </div>
            <img src="imagenes/chilaquiles.verdes.jpg" alt="Chilaquiles" class="item-img">
        </div>

        <div class="item">
            <div class="item-info">
                <span>Molletes Salados</span>
                <span>$125</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Molletes Dulces</span>
                <span>$110</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Hot Cakes (4 piezas)</span>
                <span>$110</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Omelette con queso Manchego</span>
                <span>$140</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Enfrijoladas</span>
                <span>$125</span>
            </div>
        </div>
    `,

    lonches: `
        <div class="item">
            <div class="item-info">
                <span>Lonche de Arrachera</span>
                <span>$85</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Lonche de Chorizo</span>
                <span>$85</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Lonche de Chilaquiles</span>
                <span>$85</span>
            </div>
            <img src="imagenes/lonche.chilaquiles.jpg" alt="Lonche de Chilaquiles" class="item-img">
        </div>

        <div class="item">
            <div class="item-info">
                <span>Lonche de Pollo</span>
                <span>$90</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Lonche de Jamón Serrano</span>
                <span>$185</span>
            </div>
        </div>
    `,

    ensaladas: `
        <div class="item">
            <div class="item-info">
                <span>Ensalada Mixta</span>
                <span>$135</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Ensalada Fresca</span>
                <span>$135</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Ensalada Pesto con Pollo</span>
                <span>$160</span>
            </div>
            <img src="imagenes/ensalada.pesto.pollo.jpg" alt="Ensalada Pesto" class="item-img">
        </div>
    `,

    pastas: `
        <div class="item">
            <div class="item-info">
                <span>Pasta Pomodoro</span>
                <span>$140</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Pasta Mediterránea</span>
                <span>$140</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Pasta en Crema de Champiñones</span>
                <span>$160</span>
            </div>
            <img src="imagenes/pasta.cremachampiñon.jpg" alt="Pasta en Crema" class="item-img">
        </div>

        <div class="item">
            <div class="item-info">
                <span>Pasta Carbonara</span>
                <span>$190</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Pasta Pesto</span>
                <span>$190</span>
            </div>
            <img src="imagenes/pasta.pesto.jpg" alt="Pasta Pesto" class="item-img">
        </div>

        <div class="item">
            <div class="item-info">
                <span>Lasaña de Arrachera</span>
                <span>$220</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Lasaña de Champiñones</span>
                <span>$220</span>
            </div>
        </div>
    `,

    platillos: `
        <div class="item">
            <div class="item-info">
                <span>Baguette de Arrachera</span>
                <span>$195</span>
            </div>
            <img src="imagenes/baguette.jpg" alt="Baguette de Arrachera" class="item-img">
        </div>

        <div class="item">
            <div class="item-info">
                <span>Baguette de Pollo</span>
                <span>$195</span>
            </div>
            <img src="imagenes/baguette.jpg" alt="Baguette de Pollo" class="item-img">
        </div>

        <div class="item">
            <div class="item-info">
                <span>Baguette de Chorizo</span>
                <span>$195</span>
            </div>
            <img src="imagenes/baguette.jpg" alt="Baguette de Chorizo" class="item-img">
        </div>

        <div class="item">
            <div class="item-info">
                <span>Baguette de Champiñones</span>
                <span>$195</span>
            </div>
            <img src="imagenes/baguette.jpg" alt="Baguette de Champiñones" class="item-img">
        </div>

        <div class="item">
            <div class="item-info">
                <span>Arrachera en Salsa Verde o Roja</span>
                <span>$140</span>
            </div>
            <img src="imagenes/arrachera.salsa.verde.jpg" alt="Arrachera" class="item-img">
        </div>

        <div class="item">
            <div class="item-info">
                <span>Filete de Pollo</span>
                <span>$170</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Fajitas de Pollo</span>
                <span>$170</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Pollo en Crema de Cilantro o Chipotle</span>
                <span>$170</span>
            </div>
            <img src="imagenes/pollo.cilantro.jpg" alt="Pollo en Crema" class="item-img">
        </div>

        <div class="item">
            <div class="item-info">
                <span>Enchiladas Suizas</span>
                <span>$165</span>
            </div>
            <img src="imagenes/enchiladas.jpg" alt="Enchiladas Suizas" class="item-img">
        </div>

        <div class="item">
            <div class="item-info">
                <span>Papa Alfredo</span>
                <span>$165</span>
            </div>
            <img src="imagenes/papa.alfredo.jpg" alt="Papa Alfredo" class="item-img">
        </div>
    `,

    bebidas: `
        <div class="item">
            <div class="item-info">
                <span>Agua Fresca</span>
                <span>$45</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Jugo Verde</span>
                <span>$65</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Jugo de Naranja</span>
                <span>$80</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Licuado de Fresa</span>
                <span>$90</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Frappé</span>
                <span>$75</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Limonada</span>
                <span>$55</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Naranjada</span>
                <span>$55</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Chai Frío</span>
                <span>$80</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Agua Mineral</span>
                <span>$40</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Rusa</span>
                <span>$55</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Café Americano</span>
                <span>$45</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Capuchino</span>
                <span>$60</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Chai Caliente</span>
                <span>$80</span>
            </div>
        </div>

        <div class="item">
            <div class="item-info">
                <span>Té de Limón con Miel</span>
                <span>$40</span>
            </div>
        </div>
    `,

    postres: `
        <div class="item">
            <div class="item-info">
                <span>Postres de Temporada</span>
                <span>Preguntar disponibilidad</span>
            </div>
        </div>
    `
};

function mostrarCategoria(categoria) {
    const titulo = categoria.charAt(0).toUpperCase() + categoria.slice(1);
    document.getElementById("tituloCategoria").innerText = titulo;
    
    const contenedor = document.getElementById("contenidoMenu");
    contenedor.innerHTML = menus[categoria];

    // Seleccionar todos los nuevos elementos agregados
    const items = contenedor.querySelectorAll(".item");

    items.forEach(item => {
        const info = item.querySelector(".item-info");
        const img = item.querySelector(".item-img");

        // Solo si el elemento tiene asignado una imagen de platillo
        if (img) {
            info.style.cursor = "pointer"; // Indica al usuario que puede hacer click
            
            info.addEventListener("click", () => {
                // Si la imagen está visible la oculta, si está oculta la muestra
                img.classList.toggle("mostrar");
            });
        }
    });
}

// Categoría inicial
mostrarCategoria('pastas');