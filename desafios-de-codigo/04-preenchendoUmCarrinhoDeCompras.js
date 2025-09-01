// O número de produtos a ser adicionado
let numeroDeProdutos = 2;
let produto = ["maçã", "leite"]

// TODO: Crie um array para armazenar os produtos:
// TODO: Leia os produtos e os adicione ao carrinho:
// TODO: Exiba o carrinho final no formato esperado;

let produtos = []
for(let contador = 0; contador < numeroDeProdutos; contador++) {
  let item = produto[contador]
  produtos.push(" " + item)
}
console.log("Carrinho final:" +  produtos);