Desafio Técnico: API de Gestão de Estoque
Para: Equipe de Desenvolvimento e Aplicações - QCA

Prezados,

Este repositório contém a minha solução para o desafio técnico proposto. O projeto consiste em uma API RESTful para gerenciamento de estoque, desenvolvida com o objetivo de demonstrar minhas habilidades em desenvolvimento backend, arquitetura de software e boas práticas de programação.

A seguir, apresento uma análise detalhada de como cada requisito do desafio foi implementado na solução.

✅ Atendendo aos Requisitos do Desafio
Escopo e Funcionalidades (Requisitos Funcionais)
RF001 - Gerenciamento de Categorias
Criar categoria com nome único: Implementado via POST /categories. A unicidade do nome é garantida pela restrição { unique: true } na entidade Category, tratada pelo TypeORM e pelo banco de dados.

Listar, Buscar por ID e Atualizar: Funcionalidades implementadas nos endpoints GET /categories, GET /categories/:id e PATCH /categories/:id, respectivamente.

Excluir categoria (somente se não houver produtos vinculados): A lógica foi implementada no CategoriesService. Antes de excluir, o serviço verifica se existem produtos associados à categoria. Se existirem, uma exceção BadRequestException é lançada, impedindo a exclusão e atendendo à regra de negócio.

RF002 - Gerenciamento de Produtos
Criar produto com SKU único: Implementado via POST /products. A unicidade do SKU é garantida pela restrição { unique: true } na entidade Product.

Listar todos os produtos com relacionamentos: O endpoint GET /products retorna uma lista de produtos, incluindo os objetos aninhados de category e stock, utilizando o eager loading ou relations do TypeORM para carregar os dados relacionados de forma eficiente.

Buscar, Atualizar e Excluir: Funcionalidades padrão de CRUD implementadas nos respectivos endpoints.

Excluir produto (com remoção automática do estoque): A opção { cascade: true } foi configurada na relação OneToOne entre Product e Stock. Isso garante que, ao excluir um produto, o registro de estoque correspondente seja removido automaticamente pelo TypeORM.

Vincular produto obrigatoriamente a uma categoria: A relação ManyToOne entre Product e Category foi definida como não nula ({ nullable: false }), garantindo que um produto não pode ser criado ou existir sem uma categoria associada.

RF003 - Controle de Estoque
Criar registro de estoque automaticamente: No ProductsService, logo após a criação de um novo produto, um registro de estoque é criado e vinculado a ele, garantindo que todo produto tenha seu estoque gerenciado desde o início.

Registrar entrada e saída: O endpoint POST /stock/movements centraliza essa lógica, recebendo o tipo de movimento (IN ou OUT) e atualizando o estoque de forma transacional.

Listar estoques e buscar por produto: Implementado nos endpoints GET /stock e GET /stock/product/:productId.

Histórico de movimentações: O endpoint GET /stock/movements retorna o histórico completo. Ele também aceita um query parameter (?productId=...) para filtrar as movimentações de um produto específico.

RF004 - Regras de Negócio
Não permitir estoque negativo: No StockService, antes de registrar uma saída (OUT), o sistema calcula o resultado da operação. Se a quantidade em estoque se tornar negativa, uma BadRequestException é lançada, cancelando a transação.

SKU e nome de categoria únicos: Garantido a nível de banco de dados e entidade com a opção { unique: true }.

Operações críticas devem ser atômicas: A operação de movimentação de estoque (que envolve criar um registro de movimento e atualizar a quantidade no estoque) foi implementada utilizando o QueryRunner do TypeORM. Isso garante que ambas as operações ocorram dentro de uma transação de banco de dados. Se qualquer uma das etapas falhar, um rollback é executado, mantendo a consistência dos dados.

Requisitos Não Funcionais
RNF001 - Performance
A API foi construída com NestJS, um framework de alta performance.

Para o requisito de "suportar até 100 requisições simultâneas", foi implementado um mecanismo de Rate Limiting com o @nestjs/throttler. Por padrão, a API limita a um número seguro de requisições por minuto por IP para prevenir abusos e garantir a disponibilidade.

RNF002 - Arquitetura
A arquitetura segue o padrão modular do NestJS, que promove uma separação clara de responsabilidades. O código está dividido em módulos (CategoriesModule, ProductsModule, StockModule), e cada módulo contém seus Controllers (camada de entrada/HTTP), Services (lógica de negócio) e Entities (representação do banco de dados, atuando como a camada de modelo/repositório via TypeORM).

O código foi escrito em TypeScript, garantindo uma forte tipagem e maior segurança. Comentários foram adicionados em pontos-chave para explicar a lógica.

RNF003 - Tecnologias Permitidas
A solução utiliza TypeScript e Node.js v18+, conforme o requisito.

O framework escolhido foi NestJS, que, embora não listado nas sugestões, é um dos frameworks TypeScript mais consolidados e produtivos do mercado, construído sobre Express.js (ou Fastify).

O ORM utilizado foi o TypeORM e o banco de dados é o SQLite, ambos permitidos.

Validação: O desafio sugere validação nativa. Optei por utilizar a biblioteca class-validator, pois ela se integra perfeitamente ao NestJS (via ValidationPipe) e permite uma abordagem declarativa e reutilizável (DTOs). Essa escolha, embora divirja da sugestão, representa uma prática de mercado consolidada que aumenta a robustez, a manutenibilidade e a clareza do código de validação.

RNF004 - Padronização
Respostas em JSON: Todas as respostas da API são no formato JSON.

Códigos HTTP: A API utiliza códigos de status HTTP apropriados: 200 OK, 201 Created, 204 No Content, 400 Bad Request, 404 Not Found, etc.

Tratamento de Erros: O NestJS possui um sistema de exceções integrado. Foi configurado um GlobalExceptionFilter para capturar todas as exceções e formatar as respostas de erro de maneira padronizada e clara.

Logging: O Logger integrado do NestJS foi utilizado em pontos críticos (como o bootstrap da aplicação) para registrar informações relevantes.

🚀 Instalação e Execução
(O conteúdo original com as instruções de instalação e documentação dos endpoints permanece aqui, conforme solicitado no desafio.)

Pré-requisitos
Node.js (versão 18.x ou superior)

NPM ou Yarn

Passos para Instalação
Clone o repositório:

git clone <url-do-seu-repositorio>
cd <nome-do-repositorio>

Instale as dependências:

npm install

Inicie a aplicação:

npm run start:dev

A API estará disponível em http://localhost:3000. O banco de dados db.sqlite e os dados iniciais serão criados na primeira execução.

🔌 Documentação da API (Endpoints)
(A documentação detalhada dos endpoints com exemplos de requisição e resposta permanece aqui.)

🏛️ Categorias (/categories)
...

🛍️ Produtos (/products)
...

📈 Estoque (/stock)
...

Agradeço pela oportunidade!!! 

