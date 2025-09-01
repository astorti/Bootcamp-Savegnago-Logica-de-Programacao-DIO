const valor = 115.99;

// TODO: Calcule o valor do desconto:
// TODO: Calcule o valor final, subtraindo o desconto (se houver) do valor original:
// TODO: Verifique se o valor tem desconto (true ou false):

let valorFinal = 0
if (valor > 100) {
  valorFinal = valor * 0.9
  console.log("Valor com desconto: R$ " + valorFinal.toFixed(2))
} else {
  valorFinal = valor
  console.log("Valor sem desconto: R$ " + valorFinal.toFixed(2))
}