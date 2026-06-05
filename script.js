let nombre = "";
let llaves = 0;

let inventario = {
    llave1:false,
    llave2:false,
    llave3:false,
    llave4:false
};

function actualizarLlaves(){
    document.getElementById("contadorLlaves").textContent = llaves;
}

function mensajeJuego(texto){
    document.getElementById("textoHistoria").innerHTML = texto;
}

function actualizarMensaje(){

    document.getElementById("saludo").innerHTML =
        `¡Hola, ${nombre}!`;

    mensajeJuego(`
        Acabas de mudarte a una casa preciosa con jardín y piscina.<br><br>

        Encuentras una puerta misteriosa en el desván.<br><br>

        Solo quien reúna las Cuatro Llaves descubrirá el secreto.
    `);
}

function empezar(){

    const inputNombre =
        document.getElementById("nombre");

    nombre = inputNombre.value.trim();

    if(nombre === ""){

        inputNombre.classList.add("error");
        inputNombre.placeholder = "Escribe tu nombre para continuar";
        inputNombre.focus();

        return;
    }

    inputNombre.classList.remove("error");

    document.getElementById("inicio").style.display = "none";
    document.getElementById("juego").style.display = "block";

    llaves = 0;

    inventario = {
        llave1:false,
        llave2:false,
        llave3:false,
        llave4:false
    };

    actualizarLlaves();
    actualizarMensaje();

    mostrar("inicio");
}

const escenas = {

inicio:{
    imagen:"img/inicio.png",

    accion:()=>{

        document.getElementById("mensaje").style.display = "block";

        if(inventario.llave1){

            document.getElementById("saludo").innerHTML =
                `🏆 ¡Bien hecho, ${nombre}!`;

            mensajeJuego(`
                Has encontrado la Primera Llave.

                <br><br>

                Todavía quedan tres llaves ocultas en la casa.

                <br><br>

                Explora el jardín, la piscina y la biblioteca.
            `);

        }else{

            document.getElementById("saludo").innerHTML =
                `¡Hola, ${nombre}!`;

            mensajeJuego(`
                Acabas de mudarte a una casa preciosa con jardín y piscina.<br><br>

                Encuentras una puerta misteriosa en el desván.<br><br>

                Solo quien reúna las Cuatro Llaves descubrirá el secreto.
            `);

        }
    },

    zonas:[
        { top:"84%", left:"6%",  width:"19%", height:"14%", destino:"desvan" },
        { top:"84%", left:"28%", width:"19%", height:"14%", destino:"jardin" },
        { top:"84%", left:"50%", width:"19%", height:"14%", destino:"piscina" },
        { top:"84%", left:"73%", width:"19%", height:"14%", destino:"biblioteca" }
    ]
},
desvan:{
    imagen:"img/desvan.png",

    accion:()=>{

        document.getElementById("mensaje").style.display = "block";

        if(inventario.llave1){

    document.getElementById("saludo").innerHTML =
        `¡Hola, ${nombre}!`;

    mensajeJuego(`
        ⭐ Has encontrado la Primera Llave.<br><br>

        La aventura continúa.<br><br>

        Explora el jardín, la piscina y la biblioteca para
        descubrir los siguientes secretos de la casa.
    `);

    return;
}

document.getElementById("saludo").innerHTML =
    "⭐ Estela";

        mensajeJuego(`
            Hola explorador.<br><br>

            Antes de darte una llave debo comprobar que estás preparado.

            <br><br>

            <button onclick="pregunta1()">
            Comenzar prueba
            </button>
        `);
    },

    zonas:[
        {top:"0",left:"0",width:"100%",height:"100%",destino:"inicio"}
    ]
},

busqueda:{
    imagen:"img/desvan_busqueda.png",

    accion:()=>{

        document.getElementById("mensaje").style.display =
            "none";
    },

    zonas:[
        {
            top:"8%",
            left:"82%",
            width:"8%",
            height:"8%",
            destino:"estrellaEncontrada"
        }
    ]
},

estrellaEncontrada:{
    imagen:"img/desvan_busqueda.png",

    accion:()=>{

        if(!inventario.llave1){

            inventario.llave1 = true;

            llaves++;

            actualizarLlaves();
        }

        document.getElementById("mensaje").style.display =
            "block";

        mensajeJuego(`
            ⭐ ¡Me encontraste!<br><br>

            🔑 Has conseguido la Primera Llave.

            <br><br>

            <button onclick="mostrar('inicio')">
Continuar la aventura
</button>
        `);
    },

    zonas:[]
},

jardin:{
    imagen:"img/jardin.jpeg",

    accion:()=>{

        if(!inventario.llave2){

            inventario.llave2 = true;
            llaves++;

            actualizarLlaves();

            mensajeJuego(
                "🌙 Segunda llave encontrada en el jardín."
            );
        }
    },

    zonas:[
        {
            top:"40%",
            left:"12%",
            width:"22%",
            height:"22%",
            destino:"inicio"
        }
    ]
},

piscina:{
    imagen:"img/piscina.jpeg",

    accion:()=>{

        if(!inventario.llave3){

            inventario.llave3 = true;
            llaves++;

            actualizarLlaves();

            mensajeJuego(
                "⭐ Tercera llave encontrada en la piscina."
            );
        }
    },

    zonas:[
        {
            top:"42%",
            left:"40%",
            width:"22%",
            height:"22%",
            destino:"inicio"
        }
    ]
},

biblioteca:{
    imagen:"img/biblioteca.jpeg",

    zonas:[
        {
            top:"72%",
            left:"4%",
            width:"28%",
            height:"14%",
            destino:"nube"
        },
        {
            top:"72%",
            left:"67%",
            width:"22%",
            height:"14%",
            destino:"inicio"
        }
    ]
},

nube:{
    imagen:"img/secreto_nube.jpeg",

    zonas:[
        {
            top:"74%",
            left:"18%",
            width:"64%",
            height:"14%",
            destino:"abrirPuerta"
        }
    ]
},

abrirPuerta:{
    imagen:"img/secreto_nube.jpeg",

    accion:()=>{

        if(llaves < 3){

            mensajeJuego(
                "❌ Necesitas las tres primeras llaves."
            );

            return;
        }

        mensajeJuego("✨ La puerta se abre...");

        setTimeout(()=>{

            mostrar("cuarta");

        },800);
    },

    zonas:[]
},

cuarta:{
    imagen:"img/cuarta_llave.jpeg",

    accion:()=>{

        if(!inventario.llave4){

            inventario.llave4 = true;

            llaves++;

            actualizarLlaves();

            mensajeJuego(
                "🔑 Cuarta llave conseguida."
            );
        }
    },

    zonas:[
        {
            top:"0",
            left:"0",
            width:"100%",
            height:"100%",
            destino:"dragon"
        }
    ]
},

dragon:{
    imagen:"img/dragon.jpeg",

    zonas:[
        {
            top:"0",
            left:"0",
            width:"100%",
            height:"100%",
            destino:"diploma"
        }
    ]
},

diploma:{
    imagen:"img/diploma.jpeg",

    zonas:[
        {
            top:"0",
            left:"0",
            width:"100%",
            height:"100%",
            destino:"reiniciar"
        }
    ]
},

reiniciar:{

    accion:()=>{

        llaves = 0;

        inventario = {
            llave1:false,
            llave2:false,
            llave3:false,
            llave4:false
        };

        actualizarLlaves();

        document.getElementById("juego").style.display =
            "none";

        document.getElementById("inicio").style.display =
            "block";

        document.getElementById("nombre").value = "";
    },

    zonas:[]
}

};

function pregunta1(){

    mensajeJuego(`
        ¿Qué hace un buen explorador?<br><br>

        <button onclick="incorrecta()">
        Rendirse cuando algo es difícil
        </button>

        <br><br>

        <button onclick="pregunta2()">
        Investigar y aprender
        </button>

        <br><br>

        <button onclick="incorrecta()">
        Esconderse siempre
        </button>
    `);
}

function pregunta2(){

    mensajeJuego(`
        ¿Qué es más importante?<br><br>

        <button onclick="pregunta3()">
        La amistad
        </button>

        <br><br>

        <button onclick="incorrecta()">
        Hacer trampas
        </button>

        <br><br>

        <button onclick="incorrecta()">
        Romper las reglas
        </button>
    `);
}

function pregunta3(){

    mensajeJuego(`
        Si encuentras un misterio...<br><br>

        <button onclick="incorrecta()">
        Lo ignoras
        </button>

        <br><br>

        <button onclick="finalPreguntas()">
        Lo exploras con cuidado
        </button>

        <br><br>

        <button onclick="incorrecta()">
        Sales corriendo
        </button>
    `);
}

function incorrecta(){

    mensajeJuego(`
        ❌ Respuesta incorrecta.<br><br>

        <button onclick="pregunta1()">
        Volver a empezar
        </button>
    `);
}

function finalPreguntas(){

    mensajeJuego(`
        ⭐ Excelente.<br><br>

        Has demostrado que eres un verdadero explorador.

        <br><br>

        Ahora encuentra la estrella escondida.

        <br><br>

        <button onclick="mostrar('busqueda')">
        Buscar estrella
        </button>
    `);
}

function mostrar(id){

    let escena = escenas[id];

    const mensaje =
        document.getElementById("mensaje");

    if(id === "inicio"){
        mensaje.style.display = "block";
    }else if(id !== "busqueda"){
        mensaje.style.display = "none";
    }

    if(escena.accion){
        escena.accion();
    }

    if(!escena.imagen) return;

    document.getElementById("fotoEscena").src =
        escena.imagen;

    const zonas =
        document.getElementById("zonas");

    zonas.innerHTML = "";

    escena.zonas.forEach(z=>{

        const boton =
            document.createElement("button");

        boton.className = "zona";

        boton.style.top = z.top;
        boton.style.left = z.left;
        boton.style.width = z.width;
        boton.style.height = z.height;

        boton.onclick = ()=>mostrar(z.destino);

        zonas.appendChild(boton);
    });
}