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
[**Estruturas de Controle**](#estruturas-controle) |
[**Funções**](#funções) |
[**Computação em Nuvem**](#computacao-nuvem) |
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

<div id="estruturas-controle"></div>

- [**Estruturas de Controle**](https://github.com/astorti/formacao-logica-programacao-DIO/tree/main/03-estruturas-de-controle)
    - condicionais, switch case, estruturas de repetição (for, while, do-while)

<div id="funções"></div>

- [**Funções**](https://github.com/astorti/formacao-logica-programacao-DIO/tree/main/04-funcoes)
    - Funções, Funções com parâmetros, Funções com retorno

<div id="computacao-nuvem"></div>

- **Computação em Nuvem**
    - modelo de negócio: **as a service**
    - ambiente **On Premise** vs ambiente **Cloud**
    - hybrid model
    - Infra as a Service (IaaS)
        - Platform
            - AWS
            - Azure
            - Oracle
            - GCP (Google)
    - Regions & Zones
    - Benefícios da nuvem
        - Alta disponibilidade
        - Escalabilidade
        - Previsibilidade
        - Governança
        - Elasticidade
        - Confiabilidade
        - Segurança
        - Gerenciabilidade
    - Tipos de serviços de nuvem
        - IaaS (Infraestrutura como Serviço)
        - PaaS (Plataforma com Serviço)
        - Saas (Software como Serviço) 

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

    - **Desafio 05: Frete Gratis?**:
    O objetivo deste desafio é criar uma função simples que analisa o valor total de uma compra em um e-commerce e verifica se o cliente tem direito a frete grátis. Caso o valor da compra seja superior a R$ 150,00, o frete será gratuito. Caso contrário, será informado que o frete não está incluso. **Entrada**: A entrada será um número decimal que representa o valor total da compra. O valor da compra será fornecido em reais, como por exemplo 70.00 ou 149.99. Valor da compra em formato decimal (por exemplo, 70.00, 150.00, 149.99, etc). O valor será comparado com R$ 150,00 para determinar a elegibilidade para o frete grátis. **Saída**: A função deverá retornar uma das seguintes mensagens, dependendo do valor da compra: **1**: Se o valor da compra for superior a R$ 150,00, a saída será: `Você ganhou frete grátis!`. **2**: Se o valor da compra for igual ou inferior a R$ 150,00, a saída será: `Frete não incluso.`

    - **Desafio 06: Calculadora de Cupons**:
    Em algumas promoções de e-commerce, os clientes têm a opção de aplicar cupons de desconto. A missão é criar uma função que calcule o valor final da compra após aplicar um desconto, caso o cupom seja válido. Os cupons disponíveis são "DESCONTO10" (que aplica um desconto de 10%) e "DESCONTO20" (que aplica um desconto de 20%). Se o código do cupom não for válido, o valor da compra permanece inalterado. O resultado deve ser formatado conforme o padrão monetário brasileiro (R$ XX.XX). **Entrada**: A entrada consiste em dois valores: **1**: Um número decimal representando o valor da compra (por exemplo, 100.00). **2**: Uma string representando o código do cupom (por exemplo, "DESCONTO10" ou "DESCONTO20"). **Saída**: A saída deve ser uma string no formato: `Valor final da compra: R$ XX.XX`, onde XX.XX é o valor final após o desconto (caso haja).

<div id="desafios-projetos"></div>

- **Desafios de Projetos**
    - [Classificador de Nível de Herói](https://github.com/astorti/formacao-logica-programacao-DIO/tree/main/desafios/01-classificador-de-nivel-de-heroi)
    - [Calculadora de Partidas Rankeadas](https://github.com/astorti/formacao-logica-programacao-DIO/tree/main/desafios/02-calculadora-de-partidas-rankeadas)
    - [Escrevendo as Classes de um Jogo](https://github.com/astorti/formacao-logica-programacao-DIO/tree/main/desafios/03-escrevendo-as-classes-de-um-jogo)

    <hr>
    <hr>