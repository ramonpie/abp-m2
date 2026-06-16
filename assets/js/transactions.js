
//HISTORIAL DE TRANSACCIONES (SIMULA BASE DE DATOS)
let transacciones = [
    {id:1, glosa:"Compra en línea", monto:5000},
    {id:2, glosa:"Depósito", monto:10000},
    {id:3, glosa:"Transferencia recibida", monto:75000},
     {id:4, glosa:"Cobro administración mensual", monto:500},
];


//CAPTURA LISTA DEL DOM DONDE QUEREMOS MOSTRAR LAS TRANSACCIONES
const listaTransaccionesE1 = document.getElementById("listaTransacciones");

//UTILIZAMOS UN CICLO / BUCLE PARA RECORRER LA LISTA
let elementosLi = "";

for (const transaccion of transacciones) {
    //console.log(transaccion)
   
   elementosLi +=`<li class="list-group-item border border-info"> ${transaccion.glosa} -
     ${transaccion.monto}</li>`;
     
}

//ASIGNAR LOS ELEMENTOS A LA UL DEL DOM
listaTransaccionesE1.innerHTML = elementosLi;

//AGREGAR BALANCE INICIAL
let balanceInicial = 100_000;

// DAR FORMATO A NUMEROS
const formatoUSD = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    });


//CAPTURAR ELEMENTO DEL DOM

const montoBalance = document.getElementById("montoBalance");

//console.log(montoBalance); //ver elemento en consola

//MANIPuLACIÓN DEL ELEMENTO DEL DOM

montoBalance.innerText = formatoUSD.format(balanceInicial);