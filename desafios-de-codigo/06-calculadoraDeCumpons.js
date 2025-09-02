// TODO: Crie uma função chamada calcularDesconto():
// TODO: Calcule o valor final com base no cupom:
// TODO: Implemente uma condição para aplicação dos descontos de 10% e 20%
// TODO: Imprima o valor final com o desconto, formatado para R$:

// Lê o valor total da compra e o código do cupom
let valorCompra = 200;
let cupom = "DESCONTO10";

function calcularDesconto(valor, cupom) {
  if(cupom === "DESCONTO10") {
    valor = valor * 0.9
  } else if (cupom === "DESCONTO20") {
    valor = valor * 0.8
  }
  console.log("Valor final da compra: R$ " + valor.toFixed(2))
}

// Chama a função para calcular o desconto
calcularDesconto(valorCompra, cupom);