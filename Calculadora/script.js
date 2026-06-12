const othersOp = document.getElementById("othersOp");
const numbers = document.getElementById("numbers");
const display = document.getElementById("display");

let pantallaTexto = "0"; 
let borrarEnSiguienteNumero = false;

const OTHERS_OP = [
  "X", "Calc", "", "", "Pi", "x³", "ab", 
  "√", "x²", "^", "log", "In", 
  "(-)", ".,,,", "hyp", "sin", "cos", 
  "tan", "Rc1", "Eng", "(",
  ")", ",", "m+"
];

const NUMBERS = [
  "7", "8", "9", "DEL", "AC", 
  "4", "5", "6", "*", "/", 
  "1", "2", "3", "+", "-", 
  "0", ".", "EXP", "Ans",
  "="
];

for (let index = 0; index < OTHERS_OP.length; index++) {
  const button = document.createElement("button");
  button.innerText = OTHERS_OP[index];
  othersOp.appendChild(button);
  
  if (index === 2 || index === 3) { 
    button.classList.add("hidden"); 
  } else {
    button.addEventListener("click", function() {
      presionarCientifico(OTHERS_OP[index]);
    });
  }
}

for (let index = 0; index < NUMBERS.length; index++) {
  const button = document.createElement("button");
  button.innerText = NUMBERS[index];
  numbers.appendChild(button);
  
  if (NUMBERS[index] === "DEL" || NUMBERS[index] === "AC") { 
    button.classList.add("color"); 
  }
  
  button.addEventListener("click", function() {
    presionarBasico(NUMBERS[index]);
  });
}

function actualizarPantalla() {
  display.innerText = pantallaTexto;
}

function presionarBasico(valor) {
  if (valor === "AC") {
    pantallaTexto = "0";
    borrarEnSiguienteNumero = false;
  } 
  else if (valor === "DEL") {
    if (pantallaTexto.length > 1) {
      pantallaTexto = pantallaTexto.slice(0, -1);
    } else {
      pantallaTexto = "0";
    }
  } 
  else if (valor === "=") {
    try {
      let ecuacion = pantallaTexto;
      ecuacion = ecuacion.replaceAll("π", "Math.PI");
      ecuacion = ecuacion.replaceAll("^", "**");
      
      let resultado = eval(ecuacion); 
      
      pantallaTexto = resultado.toString();
      borrarEnSiguienteNumero = true;
    } catch (error) {
      pantallaTexto = "Error";
      borrarEnSiguienteNumero = true;
    }
  } 
  else {
    if (pantallaTexto === "0" || borrarEnSiguienteNumero) {
      pantallaTexto = valor;
      borrarEnSiguienteNumero = false;
    } else {
      pantallaTexto += valor;
    }
  }
  actualizarPantalla();
}

function presionarCientifico(valor) {
  if (valor === "" || valor === "X") return;

  if (borrarEnSiguienteNumero) {
    pantallaTexto = "";
    borrarEnSiguienteNumero = false;
  }

  if (pantallaTexto === "0") {
    pantallaTexto = "";
  }

  if (valor === "Pi") {
    pantallaTexto += "π";
  } else if (valor === "√") {
    pantallaTexto += "Math.sqrt(";
  } else if (valor === "sin") {
    pantallaTexto += "Math.sin(";
  } else if (valor === "cos") {
    pantallaTexto += "Math.cos(";
  } else if (valor === "tan") {
    pantallaTexto += "Math.tan(";
  } else if (valor === "log") {
    pantallaTexto += "Math.log10(";
  } else if (valor === "In") {
    pantallaTexto += "Math.log(";
  } else if (valor === "x²") {
    pantallaTexto += "**2";
  } else if (valor === "x³") {
    pantallaTexto += "**3";
  } else if (valor === "^") {
    pantallaTexto += "^";
  } else if (valor === "(-)") {
    pantallaTexto += "-";
  } else {
    pantallaTexto += valor;
  }

  actualizarPantalla();
}