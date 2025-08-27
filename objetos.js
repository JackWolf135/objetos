const nombre = "Chepe";
const edad = 17;
const altura = 1.70;
const peso = "82kg";

//creación de objetos con object literal
const persona = {
    nombre: "Chepe",
    edad: 17,
    altura: 1.70
};

//imprimir objeto
console.log(persona);

//acceder a las propiedades del objeto

//acceso por punto
console.log(persona.nombre);
//acceso por corchetes
console.log(persona["edad"]);

//Agregamos más propiedades al objeto
persona.estado = "Viudo";

console.log(persona);

//Eliminando propiedades del objeto
delete persona.edad;

console.log(persona);

//Modificando propiedades del objeto
persona.nombre = "William";

console.log(persona);

//Asignando el valor del objeto a una variable
const nom = persona.nombre
console.log(nom);

// //Destructuring
// const {altura} = persona;
// console.log(altura);

// const {edad} = persona;
// console.log(edad);

// //desconstrucción de varios elementos
// const {nombre, estado} = persona;
// console.log(nombre, estado);
