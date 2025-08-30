import { saludar, sumar } from './funcionesEspeciales.js'; //importamos la función de otro archivo js}
import { faker } from '@faker-js/faker';
import lodash from 'lodash'


// common js - entorno común para exportar e importar cosas

console.log('Hola!'); //podemos llamar un archivo con npm run start o solo npm start.
saludar('Laura');

//todo esto nos sirve para armar modulos = integrar elementos en un archivo y puedo quitarlos cuando quiera.

//import y export = permite usar funcionalidades de un archivo a otro, usando {}.

// export default NombreFunción = exporta solo una función en específico.

//podemos poner apodos en la función (cambiar el nombre) con la palabra "as". Ej: import {saludar as SayHi}, sirve para diferenciar las funciones de otras.

const randomName = faker.person.fullName(); // Rowan Nikolaus
const randomEmail = faker.internet.email(); // Kassandra.Haley@erich.biz
const randomCat = faker.animal.cat(); // un gatito random :3

console.log(randomName, randomEmail, randomCat)

const array = [1];
const other = lodash.concat(array, 2, [3], [[4]], [1,2,3,4,5,6]);
console.log(other);