//Declara un objeto animal con las propiedades: raza, tamaño, color, muestra en consola
//y luego imprime cada una de sus propiedades por separado
const raza = "Pastor Aleman";
const tamaño = "Grande";
const color = "Marron";

const animal = {
    raza: "Pastor Aleman",
    tamaño: "Grande",
    color: "Marron"
};

console.log(animal);

console.log(animal.raza, animal.tamaño, animal.color);

//Al objeto animal agrega una nueva propiedad (la que desees) e imprime el objeto, luega elimina la propiedad raza
animal.edad = 5;
console.log(animal);
delete animal.raza;
console.log(animal);

//Crea un objeto usuario con las propiedades: nombre, email, rol, usa destructuring
//para crear variables con esas propiedades e imprímelas por consola

const usuario = {
    nombre: "Juan",
    email: "Juan@gmail.com",
    rol: "Admin"
};

const {nombre, email, rol} = usuario;
console.log(nombre, email, rol);