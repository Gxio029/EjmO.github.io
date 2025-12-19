var name = "Rocio";
var age = 45;

alert ("Hola mundo");
alert(name);
alert(age);

//Operaciones
var sum= 30+45;
var resta = 45-30;
var multi = 20*3;
alert(multi);

//Cadena de texto
var nombre= "Julio";
var apellido = "Suárez";
var nombcom = nombre + " " + apellido;
alert(nombcom);
document.writeln(nombcom);

var nam_a=prompt("Ingresa tu nombre");
var surn_b=prompt("Ingresa tu apellido");
alert("Hola tu nombre" +nam_a+ "y tu apellido es:" +surn_b+ "." );

//Arreglos
var listalum = ["Julio", "Fabiola", "Rafael", "Francisco"];
document.writeln(listalum[2]);

var Objeto= {
    nombre: "Oscar",
    edad:50,
    origen:"CDMX"
};
document.writeln(JSON.stringify(Objeto));
console.log(Objeto);

//Null
var num=10;
console.log(num);
var num=null;
console.log(num);
