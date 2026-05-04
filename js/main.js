/**
 * Ejercicio 1: Intercambio de valores usando desestructuración
 * Intercambia los valores de dos variables usando desestructuración.
 */
let a = 5, b = 10;

[b, a] = [a, b];

console.log(a); // 10
console.log(b); // 5

/**
 * Ejercicio 2: Obtener el segundo elemento de un array
 * Escribe una función que retorne el segundo elemento de un array.
 */
const segundoElemento = ([primero, segundo, tercero, cuarto]) => segundo;

console.log(segundoElemento([1, 2, 3, 4])); // 2

/**
 * Ejercicio 3: Desestructuración de un objeto con valores por defecto
 * Extrae la propiedad nombre de un objeto. Si no está presente, asigna el valor 'Desconocido'.
 */
const persona = { edad: 25 };

const { nombre = 'Desconocido', edad } = persona;

console.log(nombre); // 'Desconocido'

/**
 * Ejercicio 4: Sumar elementos de un array desestructurado
 * Crea una función que Desestructura un array con al menos 3 elementos y devuelve la suma de los primeros tres.
 */
const sumarTres = ([primero, segundo, tercero]) => primero + segundo + tercero;

console.log(sumarTres([4, 5, 6, 7])); // 15

/**
 * Ejercicio 5: Desestructuración con Rest para obtener elementos restantes
 * Escribe una función que retorne todos los elementos excepto el primero de un array.
 */
const sinPrimero = ([primero, ...restantes]) => restantes;

console.log(sinPrimero([1, 2, 3, 4])); // [2, 3, 4]

/**
 * Ejercicio 6: Desestructurar un objeto anidado
 * Extrae las propiedades nombre y pais de la variable persona.
 */
const persona2 = {
  nombre: "Roberto",
  direccion: {
    ciudad: "Quito",
    pais: "Ecuador",
  },
};

const { nombre: nombre2, direccion: { pais } } = persona2;

console.log(nombre2); // 'Roberto'
console.log(pais); // 'Ecuador'

/**
 * Ejercicio 7: Desestructuración de múltiples objetos
 * Desestructura dos objetos y combina sus propiedades en uno solo.
 */
const persona3 = { nombre: "Ana", edad: 28 };
const detalles = { profesion: "Ingeniera", pais: "España" };

const { nombre: nombre3, edad: edad2 } = persona3;
const { profesion, pais: pais2 } = detalles;

console.log({ nombre3, edad2, profesion, pais2 });
// { nombre: 'Ana', edad: 28, profesion: 'Ingeniera', pais: 'España' }

/**
 * Ejercicio 8: Desestructuración en funciones
 * Desestructura el objeto config en una función llamada conectar para extraer host y port.
 */
const config = { host: "localhost", port: 8080 };

const conectar = ({ host, port }) => `Conectando a ${host} en el puerto ${port}`;

console.log(conectar(config)); // Conectando a localhost en el puerto 8080

/**
 * Ejercicio 9: Desestructurar un array de objetos
 * Extrae el nombre del segundo objeto en un array.
 */
const personas = [{ nombre: "Juan" }, { nombre: "Pedro" }];

const [, { nombre: nombre4 }] = personas;

console.log(nombre4); // 'Pedro'
