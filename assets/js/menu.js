// DAR FORMATO A NUMEROS
const formatoUSD = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    });

let balanceInicial = 100_000;

//CAPTURAR ELEMENTO DEL DOM

const montoBalance = document.getElementById("montoBalance");

console.log(montoBalance); //ver elemento en consola

//MANIPuLACIÓN DEL ELEMENTO DEL DOM

montoBalance.innerText = formatoUSD.format(balanceInicial);

