<hr>
<img src="./assets/logo-bootcamp-savegnago.png">

### BOOTCAMP SAVEGNAGO - LÓGICA DE PROGRAMAÇÃO

Repósitório para implementação dos códigos desenvolvidos durante o **Bootcamp Savegnago - Lógica de Programação**, oferecido em parceria com a plataforma de ensino **Digital Innovation One - DIO**.
<hr>


### Links

- [Digital Innovation One (DIO)](https://www.dio.me)
- [Bootcamp Savegnago - Lógica Programação](https://www.dio.me/bootcamp/savegnago-logica-de-programacao)

### Conceitos Desenvolvidos

**OBS**: Os conceitos referentes ao estudo de lógica de programação e os Desafios de Projetos estão disponíveis no [repositório da Formação Lógica de Programação](https://github.com/astorti/formacao-logica-programacao-DIO), realizado através da plataforma de ensino Digital Innovation One - DIO.

[**Inteligencia Artificial**](#inteligencia-artificial) |
[**Intodução Lógica Programação**](#introdução-logica-programação) |
[**Operadores**](#operadores) |
[**Desafios de Códigos**](#desafios-codigos) |
[**Desafios de Projetos**](#desafios-projetos)

<hr>

<div id="inteligencia-artificial"></div>

- **Introdução à Inteligência Artificial e Engenharia de Prompts**
    - Conceito de Machine Learning;
    - Conceito de NLP (Processamento de Linguagem Natural)
    - IAs Generativas
    - Modelos de Linguagens de Grande Escala (LLM)
    - Prompts
        - Fundamentos e aplicações práticas;
        - Componentes de um Prompt
            - Instrução;
            - Exemplos (Few-Shot Learning);
            - Contexto ou Configuração;
            - Restrições ou Limitações;
            - Conteúdo principal;
            - Indicações;
            - Formato de saída;
            - Conteúdo de suporte;
        - Técnicas de Engenharia de Prompt
            - Aplicar Instruções Objetivas e Detalhadas;
            - Repetir as Instruções ao Final do Prompt;
            - Guardrails;
            - Preparação da Saída;
            - Solicitar Cadeia de Pensamento à Resposta (passo a passo do raciocício);
            - Especificação da Estrutura de Saída;
            - Dividir a Tarefa em Etapas;
            - Adicionar Sintaxe de Organizada e de Fácil Visualização;

<div id="introdução-logica-programação"></div>

- [**Introdução à Lógica de Programação**](https://github.com/astorti/formacao-logica-programacao-DIO/tree/main/01-introducao-logica-programacao)
    - Algoritmos, Fluxogramas, Input, Process, Output, Features (funcionalidades), IDE, variáveis (string, number, boolean, vetores e matrizes), comentários e constantes

<div id="operadores"></div>

- [**Operadores**](https://github.com/astorti/formacao-logica-programacao-DIO/tree/main/02-operadores)
    - operadores aritméticos (soma, subtração, multiplicação, divisão e módulo)
    - operadores de incremento (++) e decremento (--)
    - operadores de atribuição 
    - operadores relacionais
    - operadores lógicos

<div id="desafios-codigos"></div>

- **Desafio de Código**

    - **Desafio 01: Soma Total dos Itens**: 
    Você está desenvolvendo um sistema de autoatendimento para um supermercado. O cliente escaneia três produtos, e o sistema deve calcular e exibir o valor total da compra. **Entrada**: A entrada deve receber três valores numéricos (decimais), representando o preço dos produtos. **Saída**: Deverá retornar o valor total da compra no formato: `Total da compra: R$ XX.XX`  

    - **Desafio 02: Aplicando Desconto**: 
    No sistema de self-checkout, aplique um desconto de 10%, ou seja, subtraia 10% do valor total da compra, se ele for maior que R$ 100. Caso contrário, o valor permanece o mesmo.**Entrada**: A entrada será um número decimal representando o valor total da compra.**Saída**: Deverá retornar o valor final, com ou sem desconto, no formato: `Valor com desconto: R$ XX.XX` ou `Valor sem desconto: R$ XX.XX`

    - **Desafio 03: Gerenciando Estoque de um Carrinho de Compras**: 
    Você está simulando um controle simples de estoque. O sistema começa com um estoque inicial de 5 unidades. O usuário pode escolher entre duas opções: **1 - Adicionar uma quantidade ao estoque**. **2 - Retirar uma quantidade do estoque**. O sistema realiza a operação e exibe o estoque atualizado. Caso o usuário tente retirar uma quantidade maior do que o estoque disponível, o sistema deve exibir a mensagem `Estoque insuficiente` e manter o estoque inalterado. **Entrada**: A entrada será composta por dois números inteiros, na seguinte ordem:
        - O primeiro número representa a operação desejada:
            - 1 para adicionar ao estoque.
            - 2 para retirar do estoque.
        - O segundo número representa a quantidade da operação.
    
        **Saída**: O programa deve exibir uma das seguintes saídas: O estoque atualizado após a operação. Ou a mensagem Estoque insuficiente, caso a tentativa de retirada seja maior que o estoque atual.

    - **Desafio 04: Preenchendo um Carrinho de Compras**: 
    Neste desafio, você irá simular um carrinho de compras. O usuário informará quantos produtos ele deseja adicionar ao carrinho e, em seguida, será solicitado que ele insira os nomes desses produtos. O programa deve encerrar automaticamente quando o número de produtos informados for atingido e exibir a lista final de itens no carrinho. **Entrada**: O primeiro número será a quantidade de produtos que o usuário deseja adicionar ao carrinho. Após isso, o programa solicitará os nomes dos produtos, um por um, até que o número de produtos informado seja atingido. **Saída**: O programa deve exibir a lista final de produtos no carrinho no seguinte formato: `Carrinho final: produto1, produto2`

<div id="desafios-projetos"></div>

- **Desafios de Projetos**
    - [Classificador de Nível de Herói](https://github.com/astorti/formacao-logica-programacao-DIO/tree/main/desafios/01-classificador-de-nivel-de-heroi)