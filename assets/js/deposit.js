let balanceInicial = 100_000;

//CAPTURAR ELEMENTO DEL DOM

const montoBalance = document.getElementById("montoBalance");

//MANIPuLACIÓN DEL EMENTO DEL DOM
montoBalance.innerText = balanceInicial;


//EVENTO PARA CAPTURAR FORMULARIO Y CONTROLAR EVENTO SUBMIT

const formDeposito = document.getElementById("formDeposito");
//console.log(formDeposito);

formDeposito.addEventListener("submit", function(event){
    //PREVENIR EVENTO POR DEFECTO
    event.preventDefault();
    //console.log("Probando.....")
    
    //AQUÍ CAPTURAMOS EL VALOR INGRESADO POR EL USUARIO EN EL INPUT
    let montoDeposito = document.getElementById("monto").value;
    //console.log(montoDeposito);
    //console.log(typeof(montoDeposito));

    //AQUÍ REALIZAMOS LA CONVERSIÓN DE STRING A NUMBER
    montoDeposito = Number(montoDeposito);
    
    let balance = Number(montoBalance.innerText);
    //console.log("Balance", balance);
    let nuevoBalance = balance + montoDeposito;

    //VOLVEMOS A REASIGNAR AL ELEMENTO DEL DOM EL NUEVO BALANCE
    montoBalance.innerText = nuevoBalance;

    //REINICIAR EL FORMULARIO
    formDeposito.reset();

    //MENSAJE AL USUARIO DE ÉXITO
    //alert(`Se agregó un total de: ${montoDeposito}, siendo su nuevo balance: ${nuevoBalance}`);
    //-----------------------------------------------------------------------------------

    // 1. Obtener la referencia del elemento HTML del modal
    const modalElemento = document.getElementById('miModal');
    const textModal1 = document.getElementById('textModal1');
    const textModal2 = document.getElementById('textModal2');
    
    // DAR FORMATO A NUMEROS
    const formatoUSD = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    });

    let nuevoTexto = "Se agrego un total de: " + formatoUSD.format(montoDeposito);
    textModal1.innerText = nuevoTexto;

    nuevoTexto = "Su nuevo saldo es: " + formatoUSD.format(nuevoBalance);
    textModal2.innerText = nuevoTexto;
    
    // 2. Inicializar el modal utilizando la clase nativa de Bootstrap 5
    const miModalInstancia = new bootstrap.Modal(modalElemento, {
        backdrop: 'static', // Evita que se cierre al hacer clic fuera
        keyboard: true      // Permite cerrarlo con la tecla Esc
    });

    // Abre el modal de forma manual
    miModalInstancia.show(); 

    // 4. Ejemplo de cierre programático 
    const btnCerrar = document.getElementById('btnCerrar');
        btnCerrar.addEventListener('click', () => {
        // Aquí puedes realizar validaciones o peticiones Fetch / AJAX
        //console.log("Guardando datos...");
    
        // Ocultar el modal automáticamente al terminar
        miModalInstancia.hide(); 
    });


});



