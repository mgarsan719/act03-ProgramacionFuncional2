class Atleta {

    constructor(nombre, apellidos, categoria, edad, especialidad, dorsal, mejorMarca) {
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.categoria = categoria;
        this.edad = edad;
        this.especialidad = especialidad;
        this.dorsal = dorsal;
        this.mejorMarca = mejorMarca;
    }

    toString() {
        return `${this.nombre} ${this.apellidos}, de ${this.edad} años, con dorsal ${this.dorsal}`;
    }
}

const a1 = new Atleta("Mario", "Garcia Santos", "Sub-20", 21, "100 metros", 1, 18.55);
const a2 = new Atleta("Ana", "Morillo Martinez", "Sub-18", 18, "200 metros", 2, 20.21);
const a3 = new Atleta("Martin", "Rodriguez Moreno", "Sub-21", 22, "300 metros", 3, 40.55);
const a4 = new Atleta("Zacarías", "Moreno Bonilla", "Senior", 55, "Maraton", 4, 55.55);
const a5 = new Atleta("Raquel", "Jimenez Jimenez", "Máster", 50, "1500 metros", 5, 59.55);

const listaAtletas = [a1, a2, a3, a4, a5, a1];

const cuerpo = document.getElementById("cuerpo-tabla-atletas");

function imprimir_tabla(atletas) {
    vaciar_tabla();
    atletas.forEach(atleta => {
        const tr = document.createElement("tr");
        cuerpo.appendChild(tr);

        Object.values(atleta).forEach(dato => {
            const td = document.createElement("td");
            td.textContent = dato;
            tr.appendChild(td);
        });
    });

    mostrarInfo(atletas);

}

imprimir_tabla(listaAtletas);

function vaciar_tabla() {
    cuerpo.textContent = "";
}

function buscaCategoria(atletas) {
    const categoria = document.getElementById("input-busqueda").value;
    const filtro = atletas.filter(atleta => atleta.categoria.trim().toUpperCase().includes(categoria.trim().toUpperCase()));
    imprimir_tabla(filtro);
}

//mostrar todos los atletas
function limpiar_filtro(atletas) {
    let inputBusqueda = document.getElementById("input-busqueda");
    inputBusqueda.value = "";
    imprimir_tabla(atletas);

}

function estadisticas(atletas) {

    const texto = document.getElementById("msg-estadisticas");

    let sumaEdad = atletas.map(atleta => atleta.edad).reduce((edad, acum) => acum + edad);
    let edadMedia = sumaEdad / atletas.length;
    let copia = [...atletas]
    copia.sort((a1, a2) => a2.edad - a1.edad).splice(1, copia.length - 2);

    texto.textContent = `La edad media es ${edadMedia}. El atleta más mayor es ${copia[0]}. El atleta con menor edad ${copia[1]}`;
}

function inscribirAtleta(atletas) {
    let nombre = window.prompt("Introduce el nombre");
    let apellidos = window.prompt("Introduce apellidos");
    let categoria = window.prompt("Introduce categoria");
    
    let edad=0;
    do {
        edad = parseInt(window.prompt("Introduce edad"));
        if (isNaN(edad)) {
            window.alert("Introduce un numero");
        }
    } while (isNaN(edad));

    let especialidad = window.prompt("Introduce especialidad");
    
    const dorsales = atletas.map(atleta => atleta.dorsal);
    let dorsal;
    do {
        dorsal=parseInt(window.prompt("Introduce el dorsal"));
        if (isNaN(dorsal)) {
            window.alert("Introduce un numero");
        }

        if (dorsales.includes(dorsal)) {
            window.alert("El dorsal introducido ya lo tiene un atleta");
        }
    } while (isNaN(dorsal) || dorsales.includes(dorsal));
    
    let mejorMarca;
    do{
        mejorMarca= parseFloat(window.prompt("Introduce mejorMarca"));
        if(isNaN(mejorMarca)){
            window.alert("Introduce un numero");
        }
    }while(isNaN(mejorMarca));

    let atletaNuevo = new Atleta(nombre, apellidos, categoria, edad, especialidad, dorsal, mejorMarca);
    atletas.push(atletaNuevo);
    imprimir_tabla(atletas);
}

function bajaAtleta(atletas) {
    let dorsal;
    const dorsales = atletas.map(atleta => atleta.dorsal);
    do {
        dorsal = parseInt(window.prompt("Introduzca el dorsal del atleta que desea eliminar"));
        if (isNaN(dorsal)) {
            window.alert("El dorsal debe ser un numero");
        }
        else if (!dorsales.includes(dorsal)) {
            window.alert("El dorsal introducido no se encuentra")
        }
    } while (isNaN(dorsal) || !dorsales.includes(dorsal));

    atletas.splice(dorsales.indexOf(dorsal), 1);
    imprimir_tabla(atletas);
}

function ordenarAtletas(atletas) {
    const copia = [...atletas];
    copia.sort((a1, a2) => a2.nombre.localeCompare(a1.nombre))
    imprimir_tabla(copia);
}

function mostrarInfo(atletasActual) {
    const texto = document.getElementById("numeroAtletas");
    texto.textContent = `Se muestran ${atletasActual.length} de ${listaAtletas.length} atletas registrados`;
}

function mejoraMarcasPersonales(atletas) {
    let mejora;
    do {
        mejora = parseFloat(window.prompt("Introduce un porcentaje de mejora"));
        if (isNaN(mejora)) {
            window.alert("El porcentaje de mejora debe ser un numero");
        }
    } while (isNaN(mejora));

    atletas.forEach(atleta => atleta.mejorMarca = atleta.mejorMarca - (atleta.mejorMarca * (mejora / 100)));

    imprimir_tabla(atletas);
}

function eliminaDuplicados(atletas) {
    const atletas_set = new Set();
    atletas.forEach(atleta=> atletas_set.add(atleta));
    atletas=[...atletas_set];
    imprimir_tabla(atletas);
}

function vaciaRegistro(atletas) {
    let confirmacion = window.confirm("¿Estas seguro de borrar toda la tabla atletas?")
    if(confirmacion) {
        atletas.splice(0, atletas.length);
        imprimir_tabla(atletas);
    }
}