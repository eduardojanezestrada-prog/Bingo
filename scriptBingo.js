// ----- VARIABLES GLOBALES -----
const ultima = document.getElementById('ultimaBola');
const mensaje = document.getElementById('mensaje');
const INICIO = 1;
const FIN = 90;
let numAnt = null;
let intentos = 0;

// Creamos un array del 1 al 90;
let bombo = [];

// ----- FUNCIONES -----
/**
 * Función que nos genera un número aleatorio dentro de un array
 * @returns {int} - Una posición aleatoria del array
 */
function aleatorio() {
    let ale = Math.floor(Math.random()*(bombo.length-1));
    return ale;
}

/**
 * Función con la que llenamos el array
 * @param {array} A - Array que vamos a llenar con números
 * @param {int} ini - Primer número que vamos a introducir en el array
 * @param {int} fin - Número hasta el que vamos a llenar, con ese incluido
 */
function llenar(A, ini, fin) {
    for (let i = ini; i <= fin; i++) {
        A.push(i);
    }
}

/**
 * Procedimiento mediante el cual reiniciamos el juego
 */
function reiniciar() {
    // Restablecemos los valores de la página
    ultima.textContent = '-';
    mensaje.textContent = 'Pulsa "Generar número" para sacar una bola.';
    intentos = 0;
    numAnt = null;
    bombo = [];

    // Volvemos a llenar el array
    llenar(bombo,INICIO,FIN);

    // Restablecemos el tablero
    dibujarTablero();
}

/**
 * Función dibujarTablero()
 * Esta función se encarga de crear y mostrar en pantalla los números del 1 al 90, organizados en 9 filas:
 *      Fila 1:  1 al 10
 *      Fila 2:  11 al 20
 *      ...
 *      Fila 9:  81 al 90
 * Cada número se mostrará dentro de un <span> con la clase "numero", y cada fila estará dentro de un <div> con la clase "fila".
*/
function dibujarTablero() {
    // 1. Buscamos en el documento el elemento con id="tablero". Aquí es donde vamos a "pintar" todos los números.
    let tablero = document.getElementById("tablero");

    // 2. Borramos cualquier contenido anterior del tablero, por si esta función se vuelve a llamar más adelante.
    tablero.innerHTML = "";

    // 3. Empezamos por el número 1.
    let numeroActual = 1;

    // 4. Queremos crear 9 filas. Cada fila tendrá hasta 10 números.
    for (let fila = 0; fila < 9; fila++) {

        // Creamos un <div> para la fila y le ponemos la clase "fila"
        let divFila = document.createElement("div");
        divFila.className = "fila";

        // Dentro de cada fila, intentamos colocar 10 números
        for (let i = 0; i < 10; i++) {

            // Creamos un <span> para mostrar el número
            let spanNumero = document.createElement("span");

            // Le asignamos la clase "numero" (el estilo vendrá del CSS)
            spanNumero.className = "numero";

            // Le damos un id único, por ejemplo: "num-1", "num-2", ..., "num-90".
            // Esto será útil más adelante para cambiar el color desde JavaScript.
            spanNumero.id = "num-" + numeroActual;

            // El texto que verá el usuario: el propio número
            spanNumero.textContent = numeroActual;

            // Añadimos el <span> dentro del <div> de la fila
            divFila.appendChild(spanNumero);

            // Pasamos al siguiente número
            numeroActual++;
        }

        // Cuando terminamos de rellenar la fila, la añadimos dentro del <div id="tablero">
        tablero.appendChild(divFila);
    }
}

// Función que genera un nuevo número aleatorio que no haya salido aún (onclick del botón 'Generar número')
function generarNumero() {
    if (bombo.length > 0) {
        // Mostramos los números que han salido
        intentos++;
        mensaje.textContent = `Han salido ${intentos} números.`;
        // Cambiamos la clase del número anterior en caso de que haya
        if(numAnt !== null){
            document.getElementById(`num-${numAnt}`).classList.remove('ultimo');
            document.getElementById(`num-${numAnt}`).classList.add('anteriores');
        }
        // Generamos un número aletorio
        const pos = aleatorio();
        const nume = bombo[pos];
    
        // Mostramos el número
        ultima.textContent = nume;
    
        // Le añadimos el último número seleccionado la clase último
        document.getElementById(`num-${nume}`).classList.add('ultimo');
        // Guardamos el número antes de borrarlo
        numAnt = nume;
        // Lo eliminamos
        bombo.splice(pos, 1);
    } else {
        // Si confirma creamos el array de nuevo
        if (confirm('Volver a jugar?')) {
            reiniciar();
        } else {
            mensaje.textContent ="Juego finalizado. Ya han salido todos los números.";
        }
    }
}

// Llamamos a la función dibujarTablero() una vez para que el tablero aparezca en la página cuando el usuario la carga por primera vez
dibujarTablero();
llenar(bombo,INICIO,FIN);