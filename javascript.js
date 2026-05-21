// Agrega numeros y operadores a la pantalla
function agregar(valor) {
  var pantalla = document.getElementById('pantalla');
  pantalla.value = pantalla.value + valor;
}

// Calcula la operacion normal de la pantalla
function calcular() {
  var pantalla = document.getElementById('pantalla');
  var resultado = document.getElementById('resultado');

  try {
    pantalla.value = eval(pantalla.value);
    resultado.textContent = '';
  } catch (e) {
    pantalla.value = 'Error';
  }
}

// Limpia todo
function limpiar() {
  document.getElementById('pantalla').value = '';
  document.getElementById('resultado').textContent = '';
}

// Operacion 1 - PI
// Multiplica el numero en pantalla por PI
// Ejemplo: si escribes 2, da 2 * 3.14159... = 6.2831...
function calcularPi() {
  var pantalla = document.getElementById('pantalla');
  var resultado = document.getElementById('resultado');

  var numero = parseFloat(pantalla.value);

  if (isNaN(numero)) {
    resultado.textContent = 'Escribe un numero primero';
    return;
  }

  var res = numero * Math.PI;
  pantalla.value = res;
  resultado.textContent = numero + ' x π = ' + res;
}

// Operacion 2 - AL CUADRADO
// Eleva al cuadrado el numero en pantalla
// Ejemplo: si escribes 4, da 4 * 4 = 16
function calcularCuadrado() {
  var pantalla = document.getElementById('pantalla');
  var resultado = document.getElementById('resultado');

  var numero = parseFloat(pantalla.value);

  if (isNaN(numero)) {
    resultado.textContent = 'Escribe un numero primero';
    return;
  }

  var res = numero * numero;
  pantalla.value = res;
  resultado.textContent = numero + '² = ' + res;
}

// Operacion 3 - RAIZ CUADRADA
// Saca la raiz cuadrada del numero en pantalla
// Ejemplo: si escribes 9, da 3
function calcularRaiz() {
  var pantalla = document.getElementById('pantalla');
  var resultado = document.getElementById('resultado');

  var numero = parseFloat(pantalla.value);

  if (isNaN(numero)) {
    resultado.textContent = 'Escribe un numero primero';
    return;
  }

  if (numero < 0) {
    resultado.textContent = 'No se puede raiz de numero negativo';
    return;
  }

  var res = Math.sqrt(numero);
  pantalla.value = res;
  resultado.textContent = '√' + numero + ' = ' + res;
}