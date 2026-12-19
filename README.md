Logitta do Resident
Sobre o projeto

A Logitta do Resident é um projeto de loja virtual desenvolvido com HTML, CSS e JavaScript, inspirado no universo de Resident Evil.

A aplicação simula o funcionamento de um e-commerce, permitindo visualizar produtos, adicionar e remover itens do carrinho, calcular o valor total da compra e realizar um processo de checkout.

O projeto também conta com integração com a API ViaCEP, permitindo consultar automaticamente o endereço do cliente por meio do CEP informado.

Desenvolvido para fins educacionais, com o objetivo de praticar conceitos de desenvolvimento web.

Funcionalidades
Vitrine de produtos: exibição dinâmica dos produtos cadastrados, com imagens, nomes e preços.
Adicionar ao carrinho: permite adicionar produtos à lista de compras.
Remover produtos: possibilita retirar produtos do carrinho.
Controle de quantidade: incrementa a quantidade quando um produto já existente é adicionado novamente.
Cálculo automático: atualização dos subtotais e do valor total da compra.
Armazenamento local: utiliza o LocalStorage para manter os itens do carrinho mesmo após atualizar ou fechar a página.
Checkout: apresenta um resumo da compra e um formulário para preenchimento do endereço de entrega.
Consulta de CEP: integração com a API ViaCEP para preencher automaticamente rua, bairro, cidade e estado.
Validação de formulário: verifica se os dados obrigatórios de entrega foram preenchidos.
Confirmação do pedido: apresenta uma mensagem com o valor da compra e o endereço de entrega.
Layout responsivo: adapta a interface para computadores, tablets e celulares.
Tecnologias utilizadas
Tecnologia	Utilização
HTML5	Estruturação da página
CSS3	Estilização e responsividade
JavaScript	Funcionalidades e interatividade
LocalStorage	Armazenamento dos dados do carrinho
ViaCEP API	Consulta automática de endereços
Estrutura do projeto
text
Logitta-do-Resident/
│
├── index.html
├── style.css
├── script.js
│
└── imagens/
    ├── menor.png
    ├── smartwatch.jpg
    ├── ichigo.jpg
    ├── mouse.jpg
    ├── jbl.jpeg
    └── headset.jpg

Descrição dos arquivos
index.html: contém a estrutura principal da loja, incluindo cabeçalho, banner, vitrine, carrinho, checkout e confirmação do pedido.
style.css: responsável pela aparência visual, cores, espaçamentos e responsividade.
script.js: contém a lógica da aplicação, cadastro dos produtos, gerenciamento do carrinho, cálculo dos valores e finalização da compra.
imagens/: diretório que armazena as imagens utilizadas na apresentação dos produtos.
Como executar o projeto

Não é necessário instalar dependências para executar a aplicação.

Baixe ou clone este repositório:
bash
git clone URL_DO_REPOSITORIO

Entre na pasta do projeto:
bash
cd Logitta-do-Resident

Abra o arquivo index.html em um navegador.

Também é possível utilizar a extensão Live Server do Visual Studio Code para executar o projeto localmente.

Como utilizar
Acesse a página inicial da loja.
Visualize os produtos disponíveis na vitrine.
Clique em "Adicionar ao Carrinho" para selecionar os produtos.
Confira os itens adicionados e o valor total da compra.
Clique em "Finalizar Compra".
Informe o CEP e clique em "Buscar CEP".
Confira os dados de endereço preenchidos automaticamente.
Informe o número da residência.
Clique em "Confirmar Pedido".
Visualize a mensagem de confirmação da compra.
Integração com API

O projeto utiliza a API pública ViaCEP para consultar endereços brasileiros.

Endpoint utilizado:

text
https://viacep.com.br/ws/CEP/json/


A consulta é realizada utilizando fetch() e async/await.

Quando um CEP válido é informado, os campos de rua, bairro, cidade e estado são preenchidos automaticamente.

Responsividade

A interface foi desenvolvida para se adaptar a diferentes tamanhos de tela por meio de Media Queries no CSS.

Acima de 900px: vitrine organizada em três colunas.
Até 900px: vitrine organizada em duas colunas.
Até 600px: vitrine organizada em uma coluna, com ajustes no cabeçalho, carrinho e formulário de checkout.
Objetivo educacional

O projeto tem como objetivo colocar em prática conceitos fundamentais do desenvolvimento front-end, como:

Estruturação de páginas com HTML semântico.
Estilização com CSS.
Manipulação do DOM com JavaScript.
Utilização de arrays e objetos.
Criação e utilização de funções.
Manipulação de eventos.
Armazenamento de informações com LocalStorage.
Consumo de APIs externas.
Validação de formulários.
Desenvolvimento de interfaces responsivas.
Observações

Este projeto é uma simulação de uma loja virtual e possui finalidade exclusivamente educacional.

Não existe integração com sistemas reais de pagamento, banco de dados ou serviços de entrega. A confirmação do pedido acontece apenas no navegador.

Os produtos e preços são cadastrados diretamente no arquivo script.js.

Autor

Projeto desenvolvido para fins educacionais.

Logitta do Resident | 2026
