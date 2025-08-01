
let numerosecreto;
let intentos = 0;
let listanumerossorteados= [];
let numeromaximo =10;

function asignartexto(elemento, texto) {
    let elementoHtml = document.querySelector(elemento);
    elementoHtml.innerHTML = texto;
}

function verificarintento() {
    let numerousuario = parseInt(document.getElementById('valorusuario').value);

    if (isNaN(numerousuario)) {
        asignartexto('p', 'Por favor ingresa un número válido.');
        return;
    }

    if (numerousuario < 1 || numerousuario > 10) {
        asignartexto('p', 'Ingresa un número entre 1 y 10.');
        return;
    }

    if (numerousuario === numerosecreto) {
        asignartexto('p', `¡Acertaste! El número era ${numerosecreto}. Lo lograste en ${intentos} ${intentos === 1 ? 'intento' : 'intentos'}.`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (numerousuario > numerosecreto) {
            asignartexto('p', 'El número secreto es menor.');
        } else {
            asignartexto('p', 'El número secreto es mayor.');
        }
        intentos++;
        limpiar();
    }
}

function limpiar() {
    document.querySelector('#valorusuario').value = '';
}

function generarnumerosecreto() {
    let numerogenerado = Math.floor(Math.random() * numeromaximo) + 1;
    console.log(numerogenerado);
    console.log(listanumerossorteados);
   
    if (listanumerossorteados.length ==numeromaximo){
 
        asignartexto('p',' Ya se sortearon todos los numeros posibles');

    }else {


    if(listanumerossorteados.includes(numerogenerado)){
     return generarnumerosecreto();

    }else{

        listanumerossorteados.push(numerogenerado);
        return numerogenerado;
    }
   
  }

}

function condicionesiniciales() {
    asignartexto('h1', '¡Juego del número secreto!');
    asignartexto('p', `Indica un número del 1 al ${numeromaximo}`);
    numerosecreto = generarnumerosecreto();
    console.log('Número secreto:', numerosecreto); // Ahora muestra el número correcto
    intentos = 1;
    document.querySelector('#reiniciar').setAttribute('disabled', true);
}

function reiniciarjuego() {
    limpiar();
    condicionesiniciales();
}

// Inicializa el juego
condicionesiniciales();
