
const tri=(pt,en,es)=>({pt,en,es});
export default {
  id:'serenatto-sql',
  cover:'projectContent/datascience/serenatto-sql/serenatto_cover.svg',
  categories: ["data-science"],
  topics: ["data-analysis"],
  featured: false,

  tags: [
    'relational-databases',
    'data-modeling',
    'business-analytics',
    'sales-analysis',
    'customer-analysis'
  ],

  technologies: [
    'sql',
    'sqlite'
  ],
  
  github: 'https://github.com/AnnaVBB/Serenatto-Cafe-Analysis',
  
  title: tri(
    'Serenatto Café & Bistrô — Análise de negócios com SQL',
    'Serenatto Café & Bistrô — Business Analytics with SQL',
    'Serenatto Café & Bistrô — Análisis de negocios con SQL'
  ),

  summary: tri(
    'Modelagem de um banco de dados relacional e consultas SQL para analisar clientes, produtos, pedidos e faturamento de uma cafeteria fictícia.',

    'Relational database modeling and SQL queries to analyze customers, products, orders and revenue for a fictional café.',

    'Modelado de una base de datos relacional y consultas SQL para analizar clientes, productos, pedidos e ingresos de una cafetería ficticia.'
  ),

  body: tri(
    [
      'Projeto desenvolvido no curso de SQL da Alura, utilizando o cenário fictício da empresa Serenatto Café & Bistrô.',

      'O objetivo foi organizar informações de clientes, colaboradores, fornecedores, produtos e pedidos em um banco de dados relacional e utilizar consultas SQL para responder a questões de negócio e apoiar a tomada de decisões.'
    ],
    [
      'Project developed as part of an Alura SQL course, using the fictional Serenatto Café & Bistrô business scenario.',

      'The objective was to organize customer, employee, supplier, product and order information in a relational database and use SQL queries to answer business questions and support decision-making.'
    ],
    [
      'Proyecto desarrollado en un curso de SQL de Alura, utilizando el escenario ficticio de la empresa Serenatto Café & Bistrô.',

      'El objetivo fue organizar información de clientes, empleados, proveedores, productos y pedidos en una base de datos relacional y utilizar consultas SQL para responder a preguntas de negocio y apoyar la toma de decisiones.'
    ]
  ),

  methods: tri(
    [
      'Criação de seis tabelas com CREATE TABLE, definição de chaves primárias e estrangeiras e relacionamentos entre clientes, pedidos, itens e produtos.',

      'Inserção de registros com INSERT INTO e utilização de arquivos CSV de pedidos e itens de pedido.',

      'Consultas com SELECT, WHERE, UNION ALL, subconsultas e INNER, LEFT e RIGHT JOIN.',

      'Agregação de dados com SUM, AVG, COUNT, GROUP BY, HAVING e ORDER BY para análise de vendas e clientes.',

      'Uso de funções de data, CREATE VIEW e exercícios de criação de triggers para análise e consolidação do faturamento.'
    ],
    [
      'Creation of six tables with CREATE TABLE, primary and foreign keys, and relationships between customers, orders, order items and products.',

      'Record insertion with INSERT INTO and use of CSV files containing orders and order items.',

      'Queries using SELECT, WHERE, UNION ALL, subqueries, and INNER, LEFT and RIGHT JOIN.',

      'Data aggregation with SUM, AVG, COUNT, GROUP BY, HAVING and ORDER BY for sales and customer analysis.',

      'Use of date functions, CREATE VIEW and trigger creation exercises for revenue analysis and consolidation.'
    ],
    [
      'Creación de seis tablas con CREATE TABLE, claves primarias y foráneas y relaciones entre clientes, pedidos, artículos y productos.',

      'Inserción de registros con INSERT INTO y uso de archivos CSV de pedidos y artículos de pedido.',

      'Consultas con SELECT, WHERE, UNION ALL, subconsultas e INNER, LEFT y RIGHT JOIN.',

      'Agregación de datos con SUM, AVG, COUNT, GROUP BY, HAVING y ORDER BY para el análisis de ventas y clientes.',

      'Uso de funciones de fecha, CREATE VIEW y ejercicios de creación de triggers para el análisis y la consolidación de ingresos.'
    ]
  ),

  resultBlocks: [
    // 1. Modelagem do banco de dados
    {
      type: 'heading',
      text: tri(
        'Estruturação do banco de dados',
        'Database structure',
        'Estructuración de la base de datos'
      )
    },
    {
      type: 'text',
      text: tri(
        'O modelo contém seis tabelas: produtos, colaboradores, fornecedores, clientes, pedidos e itens de pedido. Os arquivos CSV incluem 450 pedidos e 882 registros de itens, com 30 produtos distintos no cadastro inicial.',

        'The model contains six tables: products, employees, suppliers, customers, orders and order items. The CSV files contain 450 orders and 882 order item records, with 30 distinct products in the initial catalog.',

        'El modelo contiene seis tablas: productos, empleados, proveedores, clientes, pedidos y artículos de pedido. Los archivos CSV contienen 450 pedidos y 882 registros de artículos, con 30 productos distintos en el catálogo inicial.'
      )
    },

    // 2. Análise de clientes
    {
      type: 'heading',
      text: tri(
        'Análise de clientes e operações',
        'Customer and operations analysis',
        'Análisis de clientes y operaciones'
      )
    },
    {
      type: 'text',
      text: tri(
        'As consultas permitiram relacionar clientes e pedidos, identificar o primeiro pedido de 2023 e investigar clientes com e sem pedidos. UNION ALL foi utilizado para reunir informações de contato de colaboradores e fornecedores.',

        'Queries linked customers and orders, identified the first order of 2023 and explored customers with and without orders. UNION ALL was used to combine employee and supplier contact information.',

        'Las consultas permitieron relacionar clientes y pedidos, identificar el primer pedido de 2023 y explorar clientes con y sin pedidos. Se utilizó UNION ALL para reunir información de contacto de empleados y proveedores.'
      )
    },

    // 3. Análise de produtos
    {
      type: 'heading',
      text: tri(
        'Análise de produtos e vendas',
        'Product and sales analysis',
        'Análisis de productos y ventas'
      )
    },
    {
      type: 'text',
      text: tri(
        'Foram elaboradas consultas para identificar produtos com preços acima da média, investigar produtos sem vendas em determinados períodos e ordenar produtos pela quantidade vendida.',

        'Queries were developed to identify above-average-priced products, investigate products with no sales in selected periods and rank products by quantity sold.',

        'Se elaboraron consultas para identificar productos con precios superiores a la media, investigar productos sin ventas en períodos determinados y ordenar los productos por cantidad vendida.'
      )
    },

    // 4. Análise de faturamento
    {
      type: 'heading',
      text: tri(
        'Faturamento e consolidação de dados',
        'Revenue and data consolidation',
        'Ingresos y consolidación de datos'
      )
    },
    {
      type: 'text',
      text: tri(
        'Foram desenvolvidas consultas para agregar os valores registrados por pedido e por dia, além de uma view para reutilizar a consulta de totais por pedido. Os scripts também incluem exercícios de triggers para atualização do faturamento diário.',

        'Queries were developed to aggregate recorded amounts by order and day, together with a view for reusing order totals. The scripts also include trigger exercises for updating daily revenue.',

        'Se desarrollaron consultas para agregar los importes registrados por pedido y día, además de una vista para reutilizar los totales por pedido. Los scripts también incluyen ejercicios de triggers para actualizar los ingresos diarios.'
      )
    }
  ],

  conclusion: tri(
    [
      'O projeto demonstra a aplicação de SQL na organização de informações comerciais e na análise de dados relacionais.',

      'As consultas desenvolvidas ilustram como transformar registros operacionais em informações úteis para compreender o comportamento dos clientes, o desempenho dos produtos e a movimentação financeira de uma empresa.'
    ],
    [
      'The project demonstrates the application of SQL to organizing business information and analyzing relational data.',

      'The queries illustrate how operational records can be transformed into information useful for understanding customer behavior, product performance and business financial activity.'
    ],
    [
      'El proyecto demuestra la aplicación de SQL a la organización de información comercial y al análisis de datos relacionales.',

      'Las consultas ilustran cómo transformar registros operativos en información útil para comprender el comportamiento de los clientes, el desempeño de los productos y la actividad financiera de una empresa.'
    ]
  ),

  results: tri([], [], []),
  figures: []
};