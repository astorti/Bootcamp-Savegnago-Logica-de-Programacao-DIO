let operacao = 2;
let quantidade = 4;
let estoque = 5;

// TODO: Implemente a condição necessária para verificar a operação. Se for 1, adiciona a quantidade ao estoque:
// TODO: Se a operação for 2, tenta retirar a quantidade do estoque:
// TODO: Caso não tenha estoque suficiente, exibe a mensagem indicada:

switch(operacao){
  case 1:
    estoque = estoque + quantidade
    console.log(estoque)
    break
  case 2:
    if(quantidade > estoque) {
      console.log("Estoque insuficiente")
    } else {
      estoque = estoque - quantidade
      console.log(estoque)
    }
    break
}