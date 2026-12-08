
/* =========================================
   PLANTILLA DE LAS CUATRO FOTOGRAFÍAS
========================================= */

function crearBloques(textos, descriptores) {

    return [

        {
            tipo: "foto",
            posicion: "izquierda",
            imagen: "foto1.jpg",
            reverso: "foto1-reverso.jpg",
            descriptor: descriptores[0],
            texto: textos[0]
        },

        {
            tipo: "foto",
            posicion: "derecha",
            imagen: "foto2.jpg",
            reverso: "foto2-reverso.jpg",
            descriptor: descriptores[1],
            texto: textos[1]
        },

        {
            tipo: "foto",
            posicion: "izquierda",
            imagen: "foto3.jpg",
            reverso: "foto3-reverso.jpg",
            descriptor: descriptores[2],
            texto: textos[2]
        },

        {
            tipo: "foto",
            posicion: "derecha",
            imagen: "foto4.jpg",
            reverso: "foto4-reverso.jpg",
            descriptor: descriptores[3],
            texto: textos[3]
        },

        {
            tipo: "audio",
            archivo: "audio1.mp3",
            descriptor: "Nuestra canción."
        }

    ];

}


/* =========================================
   CONTENIDO DE LAS CARTAS
========================================= */

const cartas = {


    /* =====================================
       JAPÓN — UNDYNE
    ===================================== */

    japon: {

        nombre: "Undyne",

        destino: "Japón",

        saludo: "Querida Undyne...",

        bloques: crearBloques([

            /* TEXTO 1 */

            `Como muchas historias, la nuestra comenzó en un salón de clases, específicamente en 4.º de primaria, 4.º Sunderland. No sé si tú recuerdes mucho de ese año. A decir verdad, a mí me cuesta un poco recordar los acontecimientos puntualmente, pero sí puedo decir que soy quien soy gracias a todo lo que vivimos a partir de ese momento, y una parte de mí cree que tú piensas lo mismo.`,


            /* TEXTO 2 */

            `En muchas ocasiones, tan solo te veo y me pongo sentimental al pensar en cuánto has crecido y madurado a lo largo de los años. Ver todo lo que has construido por mérito propio me llena de orgullo, porque me hace sentir afortunada de formar, aunque sea, una pequeña parte de tu vida.`,


            /* TEXTO 3 */

            `Una de las cosas que más amo de ti es que siempre sigues dando pasos hacia el lugar al que quieres llegar, a pesar de los dolores, las adversidades y los temores que sé que llevas por dentro. Nunca, jamás, te he visto quedarte quieta, y eso describe quién eres a mis ojos: alguien llena de pasión y luz. Una luz tan intensa que a veces brilla por mí cuando yo no la tengo.

Me inspiras a querer vivir, Sofía. Gracias por todo lo que me das a diario.`,


            /* TEXTO 4 */

            `Eres la única persona a la que quiero acudir cuando tengo un sueño nuevo, porque ansío ver ese futuro en el que podamos triunfar y caminar juntas, como siempre lo hemos hecho. Sinceramente, creo que tú eres mi alma gemela. Sé que en algún momento cualquiera puede irse de mi vida, pero tú, mi querida amiga, quiero que sepas que estaré contigo hasta el final.

Amiga mia dentro de todas las cosas que quiero cumplir a tu lado la más valiosa que hemos planeado por años es irnos a Japón y tengo presentimeinto de que pronto se hará realidad...`

        ], [

            /* DESCRIPCIONES DE LAS FOTOGRAFÍAS */

            "Japón siempre nos ha esperado.",

            "No puede esperar para caminar sobre Shinjuku.",

            "Gastaremos todo nuestro dinero en los pokemon centers.",

            "Juntas veremos a Hachiko."

        ])

    },


    /* =====================================
       MÉXICO
    ===================================== */

    mexico: {
    nombre: "Paris",
    destino: "México",
    saludo: "Paris...",

    bloques: crearBloques([

        `No puedo evitar contradecirme cuando pienso en ti.

Por una parte, me llena de rabia el simple hecho de que cruces por mi mente. Te veo y siento mi sangre hervir, escucho tus risas a lo lejos y mis ojos se llenan de lágrimas. Escucho tu nombre y lo único que quiero es volver en el tiempo.

¿No te da vergüenza verme a la cara? ¿Escuchar mis sollozos y ver mis lágrimas? ¿Será que estoy esperando demasiado de ti al pensar que, quizá, en lo más profundo de tu mente todavía exista una pequeña parte que piense en mí?

A veces creo que siempre has sido así: egoísta, alguien que piensa que, si las cosas no son a su manera, entonces no hay manera. Pero otras veces vuelvo a recordar y todo parece reescribirse.

Porque antes de todas las peleas, antes de todo el llanto y antes de aquello que terminó por romperme, solo éramos tú y yo.`,

        `Quizá eso es lo que extraño de ti: el antes. La primera mirada, la primera conversación, la primera risa. Aquel primer salón que compartimos y que me gustaba tanto. Tus brazos, cuando sentía que nadie más podía cuidarme como tú. Incluso recuerdo con cariño aquellos días en los que todavía no sabíamos lo que terminaríamos siendo el uno para el otro.

Las primeras flores, la primera cita, el primer beso. Amo esos recuerdos que tengo contigo, cuando me siento sola y triste pienso en ellos como si siguiéramos ahí. Hubo momentos en los que realmente fui tan feliz a tu lado. Y quizá por eso me cuesta tanto asimilar que tus acciones irresponsables fueran el motivo por el que me partí en dos un tiempo después.

No puedo evitar preguntarme por qué. ¿Por qué, sabiendo que me tenías ahí? ¿Sabiendo que estar a tu lado era lo único que quería y que te había elegido a ti, y solo a ti, aun así encontrabas maneras de castigarme? ¿Por qué todo tenía que convertirse en una pelea? ¿Por qué, cuando yo te entregaba todo de mí para que pudieras confiar tan solo un poco más, a tus ojos seguía sin ser suficiente? ¿Cómo podía no ser honesta contigo si te había entregado todo lo que tenía de mi?`,

        `Antes de que todo terminara, fui yo quien decidió ponerle fin a nuestra relación, pero, incluso ahora, nunca he sabido realmente qué pasó por tu mente. ¿Qué sentiste? ¿Te dolió? ¿Te arrepientes de algo? ¿Alguna vez te detuviste a pensar en todo lo que estaba pasando frente a ti?

Cuando hablo de ti, no tengo nada bueno que decir y créeme que hablo demasiado de ti. Me irrita más no poder, porque significa que sigues ahí, ocupando un espacio en mi cabeza cuando lo último que quiero es saber de ti.

Quisiera que te fueras. Que desaparecieras de mi vida y que jamás volvieras a cruzarte en mi camino.

Pero, si algo quisiera pedirte, sería que algún día, cuando hayas cumplido todo aquello que soñabas, cuando hayas obtenido todo lo que alguna vez quisiste y te encuentres en la cima del mundo, me recuerdes. Que me recuerdes como un mal sueño que te persigue, como una culpa que te carcome. Que cada vez que estés cerca de olvidarme, aparezca ese dolor punzante que me causaste. Que, por un instante, consigas sentir siquiera una pequeña parte de lo que yo tuve que vivir.`,

        `Pero sé que probablemente no será así. No te creo lo suficientemente maduro ni responsable como para asumir el dolor que dejaste detrás. Tu camino va a seguir y el recuerdo vago de mi memoria se disolverá y vivirás como tendrás que vivir.

Y, aunque me cueste admitirlo, lo único que puedo desearte es que en el futuro seas un poco más inteligente de lo que fuiste conmigo. Que cuando encuentres al verdadero amor de tu vida, no repitas con alguien más aquello que tanto daño me hizo.

Esta será la última carta que tendrás por mi parte. En cuanto a mí, tendré que aprender a vivir sin este rencor. Tendré que encontrar la manera de perdonarte, no porque lo merezcas, sino porque no quiero seguir viviendo dentro de la pesadilla que dejaste en mí.

Y quizá algún día, cuando vuelva a escuchar tu nombre, ya no tenga ganas de llorar ni de regresar en el tiempo. Quizá simplemente recuerde que alguna vez exististe y que, a pesar de todo, logré seguir adelante.`

    ], [

        "Antes de que todo se rompiera.",
        "Quizá lo que extraño es el antes.",
        "El recuerdo que quisiera que te persiguiera.",
        "La última carta."

    ])
},

    /* =====================================
       COLOMBIA — MY FRIENDS
    ===================================== */

    colombia: {

        nombre: "Gonoputas",

        destino: "Colombia",

        saludo: "Gonoputas...",

        bloques: crearBloques([

            /* TEXT 1 */

            `As of today, I recognize that the past is no longer with us, and what matters is taking responsibility, trying to make up for our mistakes, and remembering each other with kindness rather than judgment.

In the months leading up to the trip, I found myself in a strange mental place, where I didn't know what to do with my life. So when you reached out and invited me on this trip, it honestly felt like an invitation from the heavens. Sometimes I think it might have been a better idea to turn down the trip, or perhaps it would have been better if my parents had said no in the first place. But clearly, things didn't go that way. Instead, I decided to embark on another crazy adventure with the four of you, even though I wasn't prepared for any of it.

I had met everyone a year earlier, on an exchange trip we all went on. First, I met Sofi and Cristobal at the beach club, then, thanks to them, I met Noor at a burger restaurant, and finally, I met Regina after talking to her in the hallways. Looking back, it's crazy to think that we would all end up in a completely different country, experiencing all sorts of things together. I honestly didn't see that coming.

At the beginning, everything seemed perfect: an international group of friends who wanted to relive old moments together and make new memories. I didn't even feel nervous, just excited.`,


            /* TEXT 2 */

            `I know Regina and I were already on bad terms. From day one, I knew she didn't like me that much, and everyone else noticed it too. I really don't know what she had against me, or if I simply wasn't her kind of person, but without a doubt, that relationship was one of the reasons everything became so complicated. We fought a lot, often for no reason at all, which led to so many conflicts that eventually ended up involving everyone.

I wasn't much help either. Yes, Regina picked fights with pretty much everyone, all the time, but I also made some reckless decisions that put me in danger. None of you really knew what to do, so instead, you ended up laughing at the whole situation. I don't blame you. I wasn't anyone's responsibility, but it made me realize that I need to stand up for myself more.

Everyone contributed to the chaos. We were so badly organized, there was way too much alcohol, and everything had that very Latin, dramatic energy Noor once described (since she couldn't understand half of the trip because we were all speaking Spanish). There were so many miscommunications along the way.`,


            /* TEXT 3 */

            `But looking back on it all, we shared so many intense and enlightening experiences together. We all came from very different places and backgrounds, and at least for me, I had the opportunity to broaden my perspective and see things a little differently. I think the rest of you felt the same way. I remember Sofia telling me that she felt more open-minded by the end of the trip, and I feel like Cristobal and Noor experienced something similar.

I'm still sad because I'm embarrassed about some of the things I did, and also a little hurt because I felt so alone many times. Even when I was surrounded by everyone, I often felt left out and confused about how things had gotten to that point.

I can't say we all ended on good terms. Regina cut off communication with everyone, and Noor did exactly the same thing a few months later. Nowadays, I only occasionally talk to Sofia or Cristobal, and even then, not very often.`,


            /* TEXT 4 */

            `I remember how we used to tell each other that this was going to be a yearly trip and that we would all meet again. But I don't think that's ever going to happen. And even though I miss you, I don't think I want that kind of experience in my life again.

What I can say, though, is that I'm grateful for all the moments we shared, all the times we laughed, cried, danced, drank, and sang together. I have never felt more alive in my life, and it was all thanks to you.

Sofia and Cris, thank you for sharing a piece of your beautiful home with us.

Colombia is now, and forever will be, a part of me.`

        ], [

            /* PHOTOGRAPH DESCRIPTIONS */

            "An invitation from the heavens.",

            "Somewhere between friendship and chaos.",

            "Different worlds, shared memories.",

            "Forever a part of me."

        ])

    },


    /* =====================================
       FRANCIA — LA FILLE
    ===================================== */

    francia: {

        nombre: "La fille",

        destino: "Francia",

        saludo: "La fille",

        bloques: crearBloques([

            /* TEXTO 1 */

            `Cuando vi la Torre Eiffel iluminada de noche, destellando con vida propia, pensé mucho en ti. Recordé cómo le decías a mamá que el primer lugar que querías conocer fuera del país era Francia, por su arte y su belleza, que hacían latir tu corazón. Mamá te decía que, cuando cumplieras 17 años y se celebrara la edición número 33 de los Juegos Olímpicos, sería el momento perfecto para que tu hermana, ella y tú pudieran ir. Le tomabas la mano con fuerza para imaginar ese día un poquito más cerca. Era una promesa.

En un abrir y cerrar de ojos, se cumplió. Ya estabas ahí, solo que unos meses después de las Olimpiadas, recién cumplidos los 18 y completamente sola. Mamá te había cumplido tu sueño, aunque ella no estuviera a tu lado. Para ese momento ya eras alguien distinta, pero la sensación fue exactamente como la habías imaginado. Por un instante, parecía que Francia estaba hecha solo para ti y para mí.`,


            /* TEXTO 2 */

            `Cuando Francia todavía era un sueño y no una realidad, eras una niña con una sonrisa de mejilla a mejilla, un lápiz en la mano y la certeza de que eras capaz de dibujar el mundo entero. Una niña con sueños que siempre fueron más grandes que ella misma. Veo tu corazón enorme y me duele tanto pensar en todo lo que vas a tener que superar antes de poder volver a ver Francia una vez más.

Siento culpa porque vas a vivir cosas que pudieron haberse evitado y otras que te van a partir el alma entera, pero que tendrás que enfrentar de cualquier manera. Mereces un futuro brillante, en el que puedas sentirte orgullosa de todo lo que sabes y de todo lo que has hecho. Un futuro en el que tus papás puedan presumir con todos sus conocidos la gran hija que eres. Porque sé que quieres y puedes llegar a ser esa persona: alguien capaz de construir su propio mundo y hacer del mundo de los demás un lugar mejor.`,


            /* TEXTO 3 */

            `Me gustaría poder contarte que ya estoy planeando mi próximo viaje a París, ahora sí con mamá a mi lado y siendo la persona que siempre quisiste ser. Pero la realidad es que hay muchas cosas que no sé si llegaré a cumplirte. Mi futuro cada día es más incierto, pero la meta sigue siendo la misma.

Quiero consentirte y regalarte todos tus sueños, porque siento que te los debo. A lo largo del tiempo te he fallado mucho y te he lastimado física y verbalmente. Te he dedicado palabras muy feas, te he escondido en mi cuarto durante años y he desperdiciado tu tiempo en cosas que únicamente te han quitado vida. No merecías cargar con todo ese peso que puse sobre tus hombros.`,


            /* TEXTO 4 */

            `Y por eso, ahora quiero ser una mejor persona para ti y enmendar todo el daño que te he causado. Mereces vivir plenamente, viajar a París cuando te dé la gana y disfrutar de todo lo que alguna vez soñaste. Quiero que te lo imagines tan vívidamente como puedas, porque algún día será una realidad. Solamente tienes que esperar un poquito más.`

        ], [

            /* DESCRIPCIONES DE LAS FOTOGRAFÍAS */

            "Una promesa cumplida.",

            "La niña que quería dibujar el mundo.",

            "Todo lo que todavía nos debemos.",

            "Solamente un poquito más."

        ])

    },


    /* =====================================
       MALTA
    ===================================== */

    malta: {
    nombre: "Salvador",
    destino: "Malta",
    saludo: "Mi querido Salvador...",

    bloques: crearBloques([

        `El día de hoy cometí un crimen que ha extendido mi tiempo detrás de rejas, mucho más de lo que pensé. Desde hace un año he querido autoconvencerme de que lo nuestro fue una tragedia, una digna de pertenecer a una novela o a alguna de las historias que relataban los cuentos que leía de pequeña. Me gusta pensar que nuestro destino fue escrito bajo las estrellas de aquella noche en la que decías que me bajarías la luna entera. Pero quizá esa solo fue mi manera de conciliar el sueño después de despertar de mis pesadillas.

Durante ese mes, al que todavía relato como el mejor de mi vida, juré que por fin había conocido a mi príncipe, a mi salvador, a aquel que me protegería a pesar del mar, tierra y países que nos separaban. Sabía que lo nuestro tendría sus retos, pero nunca conté con que la verdadera amenaza se encontraría en el lugar más asqueroso y vil dentro de mí.`,

        `Mi niño de pelo quebrado, ojos oscuros y profundos que reflejan las olas del mar. Moriría una y otra vez por volver a pasar unos minutos en aquella playa tan bella, recostada sobre tu regazo; por volver a ver esa sonrisa que pensé que algún día sería solo mía; por volver a bailar contigo las noches de los jueves, como si fuéramos los únicos dentro de aquel lugar. Quizá lo único que quisiera sería poder cambiarme a una realidad en la que nunca te hubiera fallado.`,

        `Sin ningún derecho, ¿con qué autoridad podría siquiera permitirme extrañarte? Al final, lo más probable es que mi recuerdo para ti sea simplemente uno amargo. Pero, a pesar de todo, hoy decidí volver a sentirme cercana a ti y volví a mirar aquellas fotos, fotos que llevaba muchísimo tiempo sin ver. Ahora siento que mi sentencia por la culpa y el dolor que causé es más longeva que nunca.`,

        `Hasta el día de hoy, en mi mente retumban aquellas palabras que mencionaste cuando dijiste que te debía algo, algo que no logramos concluir, pero que algún día volveríamos a retomar: «Recuerda que todavía me debes una boda».

Esos pensamientos y promesas se sentían tan lejanos en mi vida hasta que te encontré a ti. Anhelo ese día como no tienes idea, pero mientras no me concedas el perdón y siga sentada en mi celda, aquellas palabras no serán más que una tortura.`

    ], [

        "Mi salvador.",
        "Muchos lugares que  recordar.",
        "La mejor hamburguesa.",
        "Ultima noche."

    ])
    }
};


/* =========================================
   IDENTIFICAR EL DESTINO
========================================= */

const parametros =
    new URLSearchParams(window.location.search);

const destinoSolicitado =
    parametros.get("destino");

const pais = Object.hasOwn(cartas, destinoSolicitado)
    ? destinoSolicitado
    : "japon";

const carta = cartas[pais];


/* CARPETAS DE IMÁGENES Y AUDIOS */

const rutaImagenes = `img/${pais}/`;

const rutaAudios = `audio/${pais}/`;


/* =========================================
   PERSONALIZAR ENCABEZADOS
========================================= */

document.getElementById("intro-titulo").textContent =
    carta.nombre;

document.getElementById("intro-destino").textContent =
    `Destino: ${carta.destino}`;

document.getElementById("nombre-destino").textContent =
    `Destino: ${carta.destino}`;

document.getElementById("saludo").textContent =
    carta.saludo;

document.title =
    `Transitante | ${carta.destino}`;


/* =========================================
   GENERAR CONTENIDO
========================================= */

const contenidoCarta =
    document.getElementById("contenido-carta");


carta.bloques.forEach(bloque => {

    const elemento = document.createElement("div");


    /* FOTOGRAFÍAS */

    if (bloque.tipo === "foto") {

        elemento.className = "bloque-carta";

        if (bloque.posicion === "derecha") {

            elemento.classList.add("invertido");

        }

        elemento.innerHTML = `

            <button class="foto-carta"
                    type="button"
                    aria-label="Voltear fotografía"
                    aria-pressed="false">

                <span class="foto-interior">

                    <span class="foto-frente">

                        <img alt="Fotografía del recuerdo"
                             loading="lazy">

                        <span class="pie-foto">

                            Haz clic para descubrir ↻

                        </span>

                    </span>

                    <span class="foto-reverso">

                        <img alt="Fotografía del reverso"
                             loading="lazy">

                        <span class="pie-foto"></span>

                    </span>

                </span>

            </button>

            <div class="texto-carta">

                <p></p>

            </div>

        `;


        /* IMAGEN FRONTAL */

        elemento.querySelector(".foto-frente img").src =
            rutaImagenes + bloque.imagen;


        /* IMAGEN DEL REVERSO */

        elemento.querySelector(".foto-reverso img").src =
            rutaImagenes + bloque.reverso;


        /* DESCRIPCIÓN */

        elemento.querySelector(".foto-reverso .pie-foto")
            .textContent = bloque.descriptor;


        /* TEXTO */

        elemento.querySelector(".texto-carta p")
            .textContent = bloque.texto;

    }


    /* AUDIOS INTERCALADOS */

    else if (bloque.tipo === "audio") {

        elemento.className = "recuerdo-sonoro";

        const descripcion =
            document.createElement("p");

        descripcion.textContent =
            bloque.descriptor;

        const reproductor =
            document.createElement("audio");

        reproductor.controls = true;

        reproductor.preload = "none";

        reproductor.src =
            rutaAudios + bloque.archivo;

        elemento.appendChild(descripcion);

        elemento.appendChild(reproductor);

    }

    else {

        return;

    }

    contenidoCarta.appendChild(elemento);

});


/* =========================================
   CARGAR LAS CINCO IMÁGENES MOVIBLES
========================================= */

const objetos =
    document.querySelectorAll(".objeto-movible");


objetos.forEach((objeto, i) => {

    objeto.hidden = false;

    objeto.draggable = false;


    /* CONFIRMAR QUE LA IMAGEN CARGÓ */

    objeto.addEventListener("load", () => {

        console.log(
            "Imagen cargada correctamente:",
            objeto.src
        );

    });


    /* AVISAR SI NO ENCUENTRA EL ARCHIVO */

    objeto.addEventListener("error", () => {

        console.error(
            "No se encontró la imagen:",
            objeto.src
        );

    });


    /* CARGAR IMAGEN DEL DESTINO */

    objeto.src =
        rutaImagenes + `objeto${i + 1}.png`;

});


/* =========================================
   MOVER IMÁGENES CON EL CURSOR
========================================= */

let capaSuperior = 40;


objetos.forEach(objeto => {

    let x = 0;
    let y = 0;

    let inicioX = 0;
    let inicioY = 0;

    let punteroActivo = null;


    /* EVITAR EL ARRASTRE NATIVO */

    objeto.addEventListener("dragstart", e => {

        e.preventDefault();

    });


    /* AGARRAR IMAGEN */

    objeto.addEventListener("pointerdown", e => {

        if (punteroActivo !== null) return;

        if (e.pointerType === "mouse" && e.button !== 0) {

            return;

        }

        e.preventDefault();

        punteroActivo = e.pointerId;

        inicioX = e.pageX - x;

        inicioY = e.pageY - y;

        objeto.style.zIndex = ++capaSuperior;

        objeto.classList.add("arrastrando");

        objeto.setPointerCapture(e.pointerId);

    });


    /* MOVER IMAGEN */

    objeto.addEventListener("pointermove", e => {

        if (punteroActivo !== e.pointerId) return;

        x = e.pageX - inicioX;

        y = e.pageY - inicioY;

        objeto.style.translate =
            `${x}px ${y}px`;

    });


    /* SOLTAR IMAGEN */

    function soltarObjeto(e) {

        if (punteroActivo !== e.pointerId) return;

        punteroActivo = null;

        objeto.classList.remove("arrastrando");

    }


    objeto.addEventListener(
        "pointerup",
        soltarObjeto
    );

    objeto.addEventListener(
        "pointercancel",
        soltarObjeto
    );

    objeto.addEventListener(
        "lostpointercapture",
        soltarObjeto
    );

});


/* =========================================
   VOLTEAR FOTOGRAFÍAS
========================================= */

document.querySelectorAll(".foto-carta")
    .forEach(foto => {

        foto.addEventListener("click", () => {

            const volteada =
                foto.classList.toggle("volteada");

            foto.setAttribute(
                "aria-pressed",
                String(volteada)
            );

        });

    });


/* =========================================
   INTRODUCCIÓN Y FADE
========================================= */

const introduccion =
    document.getElementById("introduccion");

const archivo =
    document.getElementById("archivo");

const reducirMovimiento =
    window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


window.scrollTo(0, 0);


setTimeout(() => {

    introduccion.classList.add("ocultar");

    archivo.classList.add("visible");

    archivo.inert = false;

    setTimeout(() => {

        introduccion.hidden = true;

    }, reducirMovimiento ? 0 : 1200);

}, reducirMovimiento ? 1500 : 3500);


/* =========================================
   AUDIO AMBIENTAL
========================================= */

const ambiente =
    document.getElementById("audio-ambiente");

const botonAudio =
    document.getElementById("boton-audio");


ambiente.src =
    rutaAudios + "ambiente.mp3";

ambiente.volume = 0.35;


botonAudio.addEventListener("click", async () => {

    if (ambiente.paused) {

        try {

            await ambiente.play();

            botonAudio.textContent =
                "Ⅱ Pausar ambiente";

        } catch (error) {

            botonAudio.textContent =
                "Audio no disponible";

            console.error(
                "No se pudo reproducir:",
                ambiente.src
            );

        }

    } else {

        ambiente.pause();

    }

});


ambiente.addEventListener("pause", () => {

    botonAudio.textContent =
        "Transcripción";

});


/* =========================================
   EVITAR QUE SE ENCIMEN LOS AUDIOS
========================================= */

document.querySelectorAll("audio")
    .forEach(audio => {

        audio.addEventListener("play", () => {

            document.querySelectorAll("audio")
                .forEach(otro => {

                    if (otro !== audio) {

                        otro.pause();

                    }

                });

        });

    });


/* DETENER TODOS LOS AUDIOS */

function detenerAudios() {

    document.querySelectorAll("audio")
        .forEach(audio => {

            audio.pause();

        });

}


/* =========================================
   REGRESAR AL MAPA
========================================= */

function regresarMapa() {

    if (document.body.classList.contains("saliendo")) {

        return;

    }

    detenerAudios();

    document.body.classList.add("saliendo");

    setTimeout(() => {

        window.location.href = "pagina2.html";

    }, reducirMovimiento ? 0 : 600);

}


document.getElementById("volver-mapa")
    .addEventListener("click", regresarMapa);


/* =========================================
   PANTALLA FINAL
========================================= */

const botonListo =
    document.getElementById("listo-btn");

const pantallaFinal =
    document.getElementById("pantalla-final");

const tituloFinal =
    document.getElementById("titulo-final");

const mensajeFinal =
    document.getElementById("mensaje-final");

const opcionesFinales =
    document.getElementById("opciones-finales");

const botonEnviar =
    document.getElementById("enviar-btn");

const botonGuardar =
    document.getElementById("guardar-btn");

const regresarFinal =
    document.getElementById("regresar-final");

const sobreFinal =
    document.querySelector(".sobre-final");


/* SOBRE DECORATIVO */

function comprobarSobre() {

    if (sobreFinal.complete &&
        sobreFinal.naturalWidth === 0) {

        sobreFinal.hidden = true;

    }

}

sobreFinal.addEventListener("error", comprobarSobre);

comprobarSobre();


/* BOTÓN LISTO */

botonListo.addEventListener("click", () => {

    detenerAudios();
    marcarCartaLeida();

    archivo.classList.add("terminada");

    archivo.inert = true;

    mensajeFinal.textContent =
        `Para ${carta.nombre} · ${carta.destino}`;

    pantallaFinal.inert = false;

    pantallaFinal.classList.add("visible");

    document.body.style.overflow = "hidden";

    document.documentElement.style.overflow = "hidden";

    botonEnviar.focus({
        preventScroll: true
    });

});


/* =========================================
   GUARDAR DECISIÓN EN EL NAVEGADOR
========================================= */

function guardarDecision(estado) {

    try {

        localStorage.setItem(

            `transitante-${pais}`,

            estado

        );

    } catch (error) {

        console.error(
            "No se pudo guardar la decisión.",
            error
        );

    }

}

function marcarCartaLeida() {

    try {

        localStorage.setItem(
            `transitante-leida-${pais}`,
            "true"
        );

    } catch (error) {

        console.error(
            "No se pudo marcar la carta como leída.",
            error
        );

    }

}


/* =========================================
   SÍ, ENVIAR
========================================= */

botonEnviar.addEventListener("click", () => {

    guardarDecision("enviada");

    opcionesFinales.hidden = true;

    sobreFinal.classList.add("enviado");

    tituloFinal.textContent =
        "Carta enviada";

    mensajeFinal.textContent =
        "Hay recuerdos que merecen llegar a su destino.";

    regresarFinal.hidden = false;

    regresarFinal.focus({
        preventScroll: true
    });

});


/* =========================================
   NO, GUARDAR
========================================= */

botonGuardar.addEventListener("click", () => {

    guardarDecision("sin-enviar");

    opcionesFinales.hidden = true;

    tituloFinal.textContent =
        "Carta por enviar";

    mensajeFinal.textContent =
        "Hay palabras que todavía necesitan tiempo.";

    regresarFinal.hidden = false;

    regresarFinal.focus({
        preventScroll: true
    });

});


/* REGRESAR DESDE LA PANTALLA FINAL */

regresarFinal.addEventListener(
    "click",
    regresarMapa
);


/* =========================================
   RESTABLECER AL VOLVER CON EL NAVEGADOR
========================================= */

window.addEventListener("pageshow", e => {

    document.body.classList.remove("saliendo");

    if (e.persisted) {

        pantallaFinal.classList.remove("visible");

        pantallaFinal.inert = true;

        archivo.classList.remove("terminada");

        archivo.inert =
            !archivo.classList.contains("visible");

        opcionesFinales.hidden = false;

        regresarFinal.hidden = true;

        sobreFinal.classList.remove("enviado");

        tituloFinal.textContent =
            "¿Quieres enviar esta carta?";

        document.body.style.overflow = "";

        document.documentElement.style.overflow = "";

    }

});
