//TODO: Crie a Função calcularFrete()
//TODO: Crie a condição para verificar se o valor total ultrapassou R$ 150.00:


// Lê o valor total da compra usando "gets"
let valorCompra = 100;

 
function calcularFrete(valor) {
  if (valor > 150) {
    console.log("Você ganhou frete grátis!")
  } else {
    console.log("Frete não incluso.")
  }
}

// Chama a função para calcular o frete
calcularFrete(valorCompra);