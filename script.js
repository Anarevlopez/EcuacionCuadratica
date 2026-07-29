function resolver(){//Se crean las variables para la ecuación
    let a = parseFloat(document.getElementById("a").value);
    let b = parseFloat(document.getElementById("b").value);
    let c = parseFloat(document.getElementById("c").value);

    if (validar(a, b, c)==false) return;//Se llama a validar los valores ingresados
    let discriminante = CalcularDiscriminante(a, b, c);//Se realiza el calculo de la discriminante y se guarda el valor
    let resultado = calculos(a, b, c, discriminante); // Se realiza las operaciones y luego guarda los resultados en la variable
    evaluarResultados(a, b, c, discriminante);
    return;
}

function validar(a, b, c){//Función de validar
    if (a == 0){//Chequea que a no sea 0
        document.getElementById("resultado").innerText = "El coeficiente A no puede ser 0";
        return false;
    }

    if (isNaN(a) || isNaN(b) || isNaN(c)){//Chequea si los valores si estan presentes
        document.getElementById("resultado").innerText = "Error: debe ingresar los 3 números";
        return false;
    }
    return true;
}

function CalcularDiscriminante(a, b, c){//Función de Ecuación de Discriminante
    let discriminante = ((b*b)-(4*a*c));
    return discriminante;// devuelve el valor de la discriminante calculada
}

function calculos(a, b, c, discriminante){//Calculos para las raices 
    let x1 = ((-b + Math.sqrt(discriminante)) / (2*a));
    let x2 = ((-b - Math.sqrt(discriminante)) / (2*a));
    return{x1: x1, x2: x2};//Se envian como objetos pq las funcioens no pueden mandar 2 valoes
}

function evaluarResultados(a, b, c, discriminante){
    if (discriminante > 0){
        let resultado = calculos(a, b, c, discriminante);
        document.getElementById("resultado").innerText =
            "Raíces reales y distintas: X1 = " + resultado.x1.toFixed(2) + " y X2 = " + resultado.x2.toFixed(2);
    }
    else if (discriminante == 0){
        let unica = -b / (2*a);
        document.getElementById("resultado").innerText =
            "Una solución real: X = " + unica.toFixed(2);
    } else {
         document.getElementById("resultado").innerText = "Dos soluciones complejas";
    }
}