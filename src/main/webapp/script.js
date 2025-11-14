/**
 * 
 */

function escribirTriangulo() {
   const numeroFilas = Number(document.getElementById("num1").value);
   let texto = "*";
   document.getElementById("escritura").innerText = "";
   for (let i = 0; i < numeroFilas; i++) {
       document.getElementById("escritura").innerText += texto;
       document.getElementById("escritura").innerHTML += "<br>";
       texto += "*";
   }
}


function escribirTriangulo2() {
   const numeroFilas = Number(document.getElementById("num1").value);
   document.getElementById("escritura").innerText = "";
   for (let i = 1; i <= numeroFilas; i++) {
       for (let j=0; j<i;j++){
           document.getElementById("escritura").innerText += "*";
       }
       document.getElementById("escritura").innerHTML += "<br>";
   }
}