//Obtener datos de la web page 
//Creacion de constantes con la informacion
const formulario = document.getElementById("formulario");
const formulario = document.getElementById("nota1");
const formulario = document.getElementById("nota2");
const formulario = document.getElementById("nota3");
const formulario = document.getElementById("nota4");

//Genera evento sonoro al enviar la info

formulario.addEventListener("submit", function(valido){
    valido.preventDefault(); //Preventdefault evita la recarga del formulario al enviar datos
    //Envio de alerta sonora al enviar datos con el botón 
});

//Toma información de notas ingresadas 
const valor1 = nota1.value.trim();
const valor2 = nota2.value.trim();
const valor3 = nota3.value.trim();
const valor4 = nota4.value.trim();
//value toma el valor del objeto
//trim elimina espacios en blanco

//Validación de ingresos completos 
if (valor1 === '' || valor2 === '' || valor3 === '' || valor4 === '' ){
    alert('¡Todos los campos deben estar llenos!');
    mensaje.textContent = "¡Todos los campos deben estar llenos!"
    return false;
}

//Conversion a numérico
const Num1 = Number (valor1);
const Num2 = Number (valor1);
const Num3 = Number (valor1);
const Num4 = Number (valor1);

//Validación de datos numericos NaN (Not a Number)
if (isNaN(Num1) || isNaN(Num2) || isNaN(Num3) || isNaN(Num4)) {
    mensaje.textContent = "¡Todas las notas deben ser numeros";
    return false;
}

//Validación rango de notas
if (
    Num1 < 0 || Num1 > 100 ||
    Num2 < 0 || Num2 > 100 ||
    Num3 < 0 || Num3 > 100 ||
    Num4 < 0 || Num4 > 100 
) {
    mensaje.textContent = "¡Las notas deben de estar en el rango de 0 a 100";
    return false;
}

//Calcúlo de promedio y redondeo de datos si es decimal
const promedio = (Num1 + Num2 + Num3 + Num4) / 4; 
const promediototal = Math.floor(Promedio); 

//Determina status de la nota
let estado = '';
if (promediototal >= 90 && promediototal <= 100) {
    estado = 'A';
} else if (promediototal >= 70) {
    estado = 'B';
} else if (promediototal >= 60){
    estado = 'C'
} else if (promediototal >= 50){
    estado = 'D'
} else {
    estado = 'E';
}

mensaje.textContent = 'Su promedio es: ' + promediototal + 'clasificado en: ' + estado;
//Salida: Su promedio es: 70 clasificado en: B
