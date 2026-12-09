$(document).ready(function () {
    const myFooter = $('.stickyFooter');
    const myFooter2 = $('.stickyFooterNoso');
    const myFooter3 = $('.stickyFooterMenu');
    const myFooter4 = $('.stickyFooterContacto');
    const myFooter5 = $('.stickyFooterGaleria');

    const allFooters = [myFooter, myFooter2, myFooter3, myFooter4, myFooter5];

    const thresholdFromBottomZIndex = 10; // Para el cambio de z-index (cuando quedan 10px para el final)


    const scrollToShowMyFooter = 450; // Valor fijo de scrollPos para mostrar myFooter
    const scrollToShowOtherFooters = 20; // Valor fijo de scrollPos para mostrar myFooter2, myFooter3, myFooter4 y myFooter5

    $(window).scroll(function () {
        const scrollPos = $(window).scrollTop();
        const windowHeight = $(window).height();
        const documentHeight = $(document).height();

        // Calcular cuánto scroll queda para llegar al final de la página
        const distanceToBottom = documentHeight - (scrollPos + windowHeight);

        /*         // --- DEBUGGING ---
                console.log("scrollPos:", scrollPos);
                console.log("distanceToBottom (Píxeles al final):", distanceToBottom);
                console.log("thresholdFromBottomZIndex:", thresholdFromBottomZIndex); */


        // --- Lógica de Display para cada footer ---

        // Footer 1 (principal)
        if (scrollPos > scrollToShowMyFooter) {
            myFooter.css('display', 'block');
        } else {
            myFooter.css('display', 'none');
        }

        // Footers 2, 3, 4 y 5
        if (scrollPos > scrollToShowOtherFooters) {
            myFooter2.css('display', 'block');
            myFooter3.css('display', 'block');
            myFooter4.css('display', 'block');
            myFooter5.css('display', 'block');
        } else {
            myFooter2.css('display', 'none');
            myFooter3.css('display', 'none');
            myFooter4.css('display', 'none');
            myFooter5.css('display', 'none');
        }

        // --- Lógica del Z-index para TODOS los footers ---
        // ESTA ES LA CLAVE: se aplicará A TODOS los footers
        // Se activa SÓLO cuando 'distanceToBottom' sea menor o igual a 'thresholdFromBottomZIndex' (que es 10)
        allFooters.forEach(footer => {
            if (distanceToBottom <= thresholdFromBottomZIndex) {
                // Cuando estamos muy cerca del final, ponlo por encima
                footer.css('z-index', '1');
                // console.log("Z-index CAMBIADO a 1"); // Debugging
            } else {
                // De lo contrario, déjalo por debajo del contenido
                footer.css('z-index', '-1');
                // console.log("Z-index CAMBIADO a -1"); // Debugging
            }
        });
    });

    const $hamburger = $('.hamburger-menu');
    const $navList = $('.navList');

    $hamburger.on('click', function () {
        $navList.toggleClass('show'); // Alterna la clase 'show' en la lista de navegación
        $(this).toggleClass('open'); // Alterna la clase 'open' en el botón de hamburguesa para la animación
    });

    // Opcional: Cerrar el menú si se hace clic en un enlace (para navegación interna)
    $navList.find('a').on('click', function () {
        if ($navList.hasClass('show')) {
            $navList.removeClass('show');
            $hamburger.removeClass('open');
        }
    });

    //Objeto de comidas (menu)

    const comidasJaponesas = {
        sushi: [
            { nombre: "Nigiri", descripcion: "Arroz prensado con una pieza de pescado o marisco encima.", ingredientesPrincipales: ["arroz", "pescado", "wasabi"] },
            { nombre: "Maki", descripcion: "Rollo de arroz y otros ingredientes envuelto en alga nori.", ingredientesPrincipales: ["arroz", "alga nori", "pescado/vegetales"] },
            { nombre: "Sashimi", descripcion: "Finas lonchas de pescado crudo sin arroz.", ingredientesPrincipales: ["pescado crudo"] },
            { nombre: "Temaki", descripcion: "Cono de alga nori relleno de arroz y otros ingredientes.", ingredientesPrincipales: ["alga nori", "arroz", "pescado/vegetales"] }
        ],
        ramen: [
            { nombre: "Tonkotsu Ramen", descripcion: "Caldo espeso de cerdo con fideos, chashu y huevo marinado.", ingredientesPrincipales: ["caldo de cerdo", "fideos", "chashu", "huevo"] },
            { nombre: "Miso Ramen", descripcion: "Caldo a base de miso con fideos y varios toppings.", ingredientesPrincipales: ["caldo de miso", "fideos", "verduras"] },
            { nombre: "Shoyu Ramen", descripcion: "Caldo a base de salsa de soja con fideos.", ingredientesPrincipales: ["caldo de soja", "fideos", "pollo/cerdo"] }
        ],
        yakitori: [
            { nombre: "Momoyaki", descripcion: "Brocheta de muslo de pollo.", ingredientesPrincipales: ["muslo de pollo"] },
            { nombre: "Negima", descripcion: "Brocheta de muslo de pollo y cebolla galesa.", ingredientesPrincipales: ["pollo", "cebolla galesa"] },
            { nombre: "Tsukune", descripcion: "Brocheta de albóndigas de pollo.", ingredientesPrincipales: ["pollo picado"] }
        ],
        postres: [
            { nombre: "Mochi", descripcion: "Bolas de arroz glutinoso rellenas de helado o pasta de judía roja.", ingredientesPrincipales: ["arroz glutinoso", "helado/judía roja"] },
            { nombre: "Dorayaki", descripcion: "Tortitas rellenas de anko (pasta de judía roja dulce).", ingredientesPrincipales: ["harina", "huevo", "anko"] }
        ],
        bebidas: [
            { nombre: "Sake", descripcion: "Bebida alcohólica de arroz fermentado.", ingredientesPrincipales: ["arroz", "agua", "levadura"] },
            { nombre: "Té Verde", descripcion: "Infusión de hojas de té verde.", ingredientesPrincipales: ["hojas de té verde", "agua"] },
            { nombre: "Coca-Cola", descripcion: "Coca-Cola Zero y Original" },
            { nombre: "Acuarius", descripcion: "Limon, Naranja, Durazno" }
        ]
    };

    // llenado de datos con el objeto comidasJaponesas

    //sushi

    const $contenedorSushi = $('.contenidoSushi');

    if ($contenedorSushi.length) {
        let $htmlsushi = '';

        comidasJaponesas.sushi.forEach(sushi => {

            $htmlsushi += `
        <div class="item">
          <h2>${sushi.nombre}</h2>
          <p>${sushi.descripcion}</p>
        </div>
      `;
        });

        $contenedorSushi.html($htmlsushi);

    } else {
        console.error('El elemento con la clase "contenidoSushi" no fue encontrado en el DOM.');
    };

    //ramen

    const $contenedorRamen = $('.contenidoRamen');

    if ($contenedorRamen.length) {
        let $htmlramen = '';

        comidasJaponesas.ramen.forEach(ramen => {

            $htmlramen += `
        <div class="item">
          <h2>${ramen.nombre}</h2>
          <p>${ramen.descripcion}</p>
        </div>
      `;
        });

        $contenedorRamen.html($htmlramen);

    } else {
        console.error('El elemento con la clase "contenidoRamen" no fue encontrado en el DOM.');
    };

    //yakitori

    const $contenedorYakitori = $('.contenidoYakitori');

    if ($contenedorYakitori.length) {
        let $htmlyakitori = '';

        comidasJaponesas.yakitori.forEach(yakitori => {

            $htmlyakitori += `
        <div class="item">
          <h2>${yakitori.nombre}</h2>
          <p>${yakitori.descripcion}</p>
        </div>
      `;
        });

        $contenedorYakitori.html($htmlyakitori);

    } else {
        console.error('El elemento con la clase "contenidoYakitori" no fue encontrado en el DOM.');
    };

    //postres

    const $contenedorPostres = $('.contenidoPostres');

    if ($contenedorPostres.length) {
        let $htmlpostres = '';

        comidasJaponesas.postres.forEach(postres => {

            $htmlpostres += `
        <div class="item">
          <h2>${postres.nombre}</h2>
          <p>${postres.descripcion}</p>
        </div>
      `;
        });

        $contenedorPostres.html($htmlpostres);

    } else {
        console.error('El elemento con la clase "contenidoPostres" no fue encontrado en el DOM.');
    };

    //bebidas

    const $contenedorBebidas = $('.contenidoBebidas');

    if ($contenedorBebidas.length) {
        let $htmlbebidas = '';

        comidasJaponesas.bebidas.forEach(bebidas => {

            $htmlbebidas += `
        <div class="item">
          <h2>${bebidas.nombre}</h2>
          <p>${bebidas.descripcion}</p>
        </div>
      `;
        });

        $contenedorBebidas.html($htmlbebidas);

    } else {
        console.error('El elemento con la clase "contenidoBebidas" no fue encontrado en el DOM.');
    };


    //Guardado de datos obtenidos en el formulario de la vista Contacto

    $('#formularioContacto').on('submit', function (event) {
        // 1. Evitar el envío por defecto del formulario
        event.preventDefault();

        // 2. Crear un objeto vacío para almacenar los datos
        const datosFormulario = {};

        // 3. Recopilar los datos de cada campo del formulario

        // Campo 'quien'
        datosFormulario.quien = $('#quien').val();

        // Campo 'correo'
        datosFormulario.correo = $('#correo').val();

        // Campo 'cuando' (fecha)
        datosFormulario.fecha = $('#fecha').val();

        // Campo 'cuantos' (número de personas)
        datosFormulario.cuantos = $('#cuantos').val();
        // Opcional: Convertir 'cuantos' a número si necesitas hacer operaciones matemáticas con él
        // datosFormulario.cuantos = parseInt($('#cuantos').val(), 10);

        // Campo 'mensaje' (textarea)
        datosFormulario.mensaje = $('#mensaje').val();

        // 4. Mostrar el objeto en la consola para verificar
        console.log("Datos del formulario recogidos:");
        console.log(datosFormulario);

        // Limpiar el formulario después de enviar
        this.reset();
    });

    //Galeria

    let slideIndex = 1;
    showSlides(slideIndex);

    // Función para avanzar o retroceder en las diapositivas
    window.plusSlides = function (n) {
        showSlides(slideIndex += n);
    };

    // Función para ir a una diapositiva específica
    window.currentSlide = function (n) {
        showSlides(slideIndex = n);
    };

    function showSlides(n) {
        const $slides = $(".contImg");
        const $dots = $(".min");
        const $captionText = $("#descripcion");

        if (n > $slides.length) {
            slideIndex = 1;
        }
        if (n < 1) {
            slideIndex = $slides.length;
        }

        $slides.hide(); // Oculta todas las diapositivas
        $dots.removeClass("active"); // Remueve la clase 'active' de todos los puntos

        $slides.eq(slideIndex - 1).show(); // Muestra la diapositiva actual
        $dots.eq(slideIndex - 1).addClass("active"); // Agrega la clase 'active' al punto actual
        $captionText.html($dots.eq(slideIndex - 1).attr("alt")); // Actualiza el texto de la leyenda
    }
});